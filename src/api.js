import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import {
  activateVersion, applySteps, clearImpacted, createBizline, deleteBizline, diffSteps, dismissVersion, getBizline, getProject,
  listBizlines, listRecycleBizlines, listRuns, listVersions, normalizeSteps, readRun, readVersion, restoreBizline, runDir,
  setBizlineEnabled, summarizeDiff, updateBizlineMeta, StoreError,
} from './store.js'
import { activeRunId, cancelRun, RunnerError, startRun } from './runner.js'
import { getGitStatus, syncGit, triggerGitSync } from './git.js'
import { buildRewritePrompt, extractJson, resolveModelSelection, runAnalysisPrompt } from './analysis.js'
import {
  checkRunReadiness, configOverview, createAccount, createDomain, createEnvironment, createMaterial, createRule,
  deleteAccount, deleteDomain, deleteEnvironment, deleteMaterial, deleteRule, getMaterial, listAccounts, listDomains,
  listEnvironments, listMaterials, listMenus, listRules, materialLocalPath, readMaterialFile, readMenus, updateAccount,
  updateDomain, updateEnvironment, updateRule,
} from './config-store.js'
import { startMenuSync } from './menu-sync.js'

const lastAutoGit = new Map()

function json(data, status = 200) {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })
}

function fail(error) {
  const code = error?.code || 'INTERNAL'
  const statusMap = {
    NOT_FOUND: 404, VERSION_CONFLICT: 409, RUN_BUSY: 409, INVALID: 400,
    NO_MODEL: 400, NOT_GIT: 400, ANALYSIS_FAILED: 502, ANALYSIS_INVALID: 502,
  }
  const status = statusMap[code] ?? 500
  return json({ ok: false, error: { code, message: String(error?.message ?? error), details: error?.details } }, status)
}

async function body(request) {
  if (request.method === 'GET' || request.method === 'HEAD') return {}
  try { return await request.json() } catch { return {} }
}

function registryOf(ctx) {
  const reg = ctx.get('workspaceRegistry')
  if (!reg) throw new StoreError('dsh 工作区服务不可用', 'INTERNAL')
  return reg
}

export function listWorkspaces(ctx) {
  const reg = registryOf(ctx)
  return reg.list().map(ws => ({
    workspaceId: ws.id,
    title: ws.title || ws.id,
    path: reg.environments.mainDirectory(ws.defaultEnvironmentId),
  }))
}

export function resolveWorkspace(ctx, workspaceId) {
  const reg = registryOf(ctx)
  if (workspaceId) {
    const ws = reg.get(workspaceId)
    if (!ws) throw new StoreError(`工作区不存在：${workspaceId}`, 'NOT_FOUND')
    return { workspaceId: ws.id, title: ws.title || ws.id, path: reg.environments.mainDirectory(ws.defaultEnvironmentId) }
  }
  const first = reg.list()[0]
  if (!first) throw new StoreError('尚未创建任何工作区，请先在 dsh 中选择或添加工作区', 'NOT_FOUND')
  return { workspaceId: first.id, title: first.title || first.id, path: reg.environments.mainDirectory(first.defaultEnvironmentId) }
}

function versionBrief(version) {
  return {
    version: version.version, status: version.status, source: version.source, note: version.note,
    baseVersion: version.baseVersion, createdAt: version.createdAt, analysis: version.analysis ?? null,
  }
}

async function buildProposals(ws, metas) {
  const proposals = []
  for (const meta of metas) {
    const versions = await listVersions(ws, meta.id)
    const active = versions.find(v => v.version === meta.activeVersion)
    for (const version of versions.filter(v => v.status === 'proposed')) {
      const diff = active ? diffSteps(active.steps, version.steps) : null
      proposals.push({
        bizlineId: meta.id, bizlineName: meta.name, domain: meta.domain,
        version: version.version, source: version.source, note: version.note, createdAt: version.createdAt,
        analysis: version.analysis ?? null,
        diff, diffSummary: diff ? summarizeDiff(diff) : '',
      })
    }
  }
  return proposals
}

async function handleOverview(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
  const ws = wsInfo.path
  const project = await getProject(ws)
  const metas = await listBizlines(ws)
  const allRuns = await listRuns(ws)
  const runStats = new Map()
  const latestRunByLine = new Map()
  for (const run of allRuns) {
    if (!latestRunByLine.has(run.bizlineId)) latestRunByLine.set(run.bizlineId, run)
    if (run.status === 'cancelled') continue
    const stat = runStats.get(run.bizlineId) || { testCount: 0, passed: 0 }
    stat.testCount += 1
    if (run.status === 'passed') stat.passed += 1
    runStats.set(run.bizlineId, stat)
  }
  const bizlines = []
  for (const meta of metas) {
    const versions = await listVersions(ws, meta.id)
    const active = versions.find(v => v.version === meta.activeVersion)
    const stats = runStats.get(meta.id)
    const testCount = stats?.testCount ?? 0
    const stepCount = active?.steps?.length ?? 0
    const latestRun = latestRunByLine.get(meta.id)
    let doneSteps = 0
    if (latestRun) {
      doneSteps = (latestRun.steps || []).filter(s => s.status === 'passed' || s.status === 'failed' || s.status === 'skipped').length
      if (latestRun.status === 'passed' && doneSteps === 0) doneSteps = stepCount
      doneSteps = stepCount ? Math.min(doneSteps, stepCount) : 0
    }
    bizlines.push({
      id: meta.id, code: meta.code || '', name: meta.name, domain: meta.domain, domainCode: meta.domainCode || '',
      description: meta.description, enabled: meta.enabled !== false, sortOrder: meta.sortOrder ?? 0,
      prerequisites: meta.prerequisites || [],
      activeVersion: meta.activeVersion, latestVersion: meta.latestVersion,
      stepCount,
      doneSteps,
      proposedCount: versions.filter(v => v.status === 'proposed').length,
      testCount,
      successRate: testCount > 0 ? Number((stats.passed / testCount).toFixed(4)) : 0,
      impacted: meta.impacted, lastRun: meta.lastRun, updatedAt: meta.updatedAt,
    })
  }
  const proposals = await buildProposals(ws, metas)
  const activeId = activeRunId(ws)
  let activeRun = null
  if (activeId) {
    try { activeRun = await readRun(ws, activeId) } catch { activeRun = null }
  }
  const git = await getGitStatus(ctx, ws)
  const modelSelection = resolveModelSelection(ctx)
  let autoSyncing = git.syncing
  if (git.isGit && git.pending && !git.syncing && modelSelection) {
    const last = lastAutoGit.get(ws) ?? 0
    if (Date.now() - last > 30000) {
      lastAutoGit.set(ws, Date.now())
      triggerGitSync(ctx, ws, { modelSelection, wait: false })
      autoSyncing = true
    }
  }
  let config = null
  let runReady = null
  try {
    config = await configOverview(ws)
    runReady = await checkRunReadiness(ws)
  } catch { /* ignore config errors */ }
  const recentRuns = allRuns.slice(0, 8).map(r => ({
    id: r.id, bizlineId: r.bizlineId, bizlineName: r.bizlineName, version: r.version,
    status: r.status, startedAt: r.startedAt, finishedAt: r.finishedAt, summary: r.summary,
    healStatus: r.heal?.status ?? null, healProposalVersion: r.heal?.proposalVersion ?? null,
  }))
  return json({
    ok: true,
    workspace: wsInfo,
    modelAvailable: Boolean(modelSelection),
    projectSettings: project.settings,
    config,
    runReady,
    bizlines,
    proposals,
    activeRun: activeRun ? {
      id: activeRun.id, bizlineId: activeRun.bizlineId, bizlineName: activeRun.bizlineName,
      version: activeRun.version, status: activeRun.status, startedAt: activeRun.startedAt,
      currentStepIndex: activeRun.currentStepIndex,
      steps: activeRun.steps.map(s => ({ stepId: s.stepId, title: s.title, status: s.status })),
    } : null,
    git: { ...git, syncing: autoSyncing },
    recentRuns,
  })
}

async function handleBizlineDetail(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
  const ws = wsInfo.path
  const id = url.searchParams.get('id')
  if (!id) throw new StoreError('缺少业务线 id')
  const meta = await getBizline(ws, id)
  const versions = await listVersions(ws, meta.id)
  const activeVersion = versions.find(v => v.version === meta.activeVersion) ?? null
  const latestVersion = versions.find(v => v.version === meta.latestVersion) ?? null
  const runs = (await listRuns(ws, meta.id)).slice(0, 20).map(r => ({
    id: r.id, version: r.version, status: r.status, startedAt: r.startedAt, finishedAt: r.finishedAt,
    summary: r.summary, healStatus: r.heal?.status ?? null, healProposalVersion: r.heal?.proposalVersion ?? null,
  }))
  return json({
    ok: true,
    workspace: wsInfo,
    bizline: meta,
    activeVersionData: activeVersion,
    latestVersionData: latestVersion,
    versions: versions.map(versionBrief),
    runs,
  })
}

async function handleVersionDetail(ctx, url) {
  const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
  const ws = wsInfo.path
  const bizlineId = url.searchParams.get('bizlineId')
  const versionNum = Number(url.searchParams.get('version'))
  if (!bizlineId || !Number.isInteger(versionNum)) throw new StoreError('缺少 bizlineId 或 version')
  const meta = await getBizline(ws, bizlineId)
  const version = await readVersion(ws, bizlineId, versionNum)
  let diff = null
  if (version.version !== meta.activeVersion) {
    try {
      const active = await readVersion(ws, bizlineId, meta.activeVersion)
      diff = diffSteps(active.steps, version.steps)
    } catch { diff = null }
  }
  return json({ ok: true, bizline: meta, version, diff, diffSummary: diff ? summarizeDiff(diff) : '' })
}

const routes = [
  ['/api/touchstone/workspaces', ['GET'], async (ctx) => json({ ok: true, workspaces: listWorkspaces(ctx), modelAvailable: Boolean(resolveModelSelection(ctx)) })],
  ['/api/touchstone/overview', ['GET'], async (ctx, request, url) => handleOverview(ctx, url)],
  ['/api/touchstone/bizline', ['GET'], async (ctx, request, url) => handleBizlineDetail(ctx, url)],
  ['/api/touchstone/version', ['GET'], async (ctx, request, url) => handleVersionDetail(ctx, url)],
  ['/api/touchstone/runs', ['GET'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const bizlineId = url.searchParams.get('bizlineId') || undefined
    const runs = await listRuns(wsInfo.path, bizlineId)
    return json({
      ok: true,
      runs: runs.slice(0, 60).map(r => ({
        id: r.id, bizlineId: r.bizlineId, bizlineName: r.bizlineName, domain: r.domain, version: r.version,
        status: r.status, startedAt: r.startedAt, finishedAt: r.finishedAt, summary: r.summary,
        steps: r.steps.map(s => ({ stepId: s.stepId, title: s.title, status: s.status })),
        heal: r.heal, reportPath: r.reportPath,
      })),
    })
  }],
  ['/api/touchstone/run', ['GET'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const run = await readRun(wsInfo.path, url.searchParams.get('id'))
    return json({ ok: true, run })
  }],
  ['/api/touchstone/run/report', ['GET', 'HEAD'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const runId = url.searchParams.get('id')
    const run = await readRun(wsInfo.path, runId)
    const html = await readFile(join(runDir(wsInfo.path, runId), 'report.html'), 'utf8').catch(() => '<p>报告尚未生成</p>')
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } })
    return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } })
  }],
  ['/api/touchstone/bizlines', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await createBizline(wsInfo.path, {
      name: data.name, domain: data.domain, description: data.description,
      dependencies: data.dependencies, criteria: data.criteria, cleanup: data.cleanup,
      prerequisites: data.prerequisites, steps: data.steps, note: data.note,
      source: 'manual', createdBy: 'ui',
    })
    return json({ ok: true, bizline: result.bizline, version: result.version.version })
  }],
  ['/api/touchstone/bizline/steps', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await applySteps(wsInfo.path, {
      bizlineId: data.bizlineId, baseVersion: Number(data.baseVersion), steps: data.steps,
      note: data.note, source: data.source === 'ai_rewrite' ? 'ai_rewrite' : 'manual', createdBy: 'ui',
    })
    return json({ ok: true, ...result, diffSummary: result.summary })
  }],
  ['/api/touchstone/bizline/meta', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const meta = await updateBizlineMeta(wsInfo.path, data.bizlineId, data.patch || {})
    return json({ ok: true, bizline: meta })
  }],
  ['/api/touchstone/bizline/activate', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await activateVersion(wsInfo.path, data.bizlineId, Number(data.version))
    return json({ ok: true, ...result })
  }],
  ['/api/touchstone/bizline/dismiss', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await dismissVersion(wsInfo.path, data.bizlineId, Number(data.version))
    return json({ ok: true, ...result })
  }],
  ['/api/touchstone/bizline/clear-impacted', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const meta = await clearImpacted(wsInfo.path, data.bizlineId)
    return json({ ok: true, bizline: meta })
  }],
  ['/api/touchstone/run/start', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const modelSelection = resolveModelSelection(ctx)
    const { run } = await startRun(ctx, {
      workspaceDir: wsInfo.path, bizlineId: data.bizlineId, version: data.version,
      modelSelection, source: 'ui',
    })
    return json({ ok: true, run: { id: run.id, bizlineId: run.bizlineId, bizlineName: run.bizlineName, version: run.version, status: run.status } })
  }],
  ['/api/touchstone/run/cancel', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await cancelRun(ctx, wsInfo.path, data.runId)
    return json({ ok: result.ok, message: result.message, status: result.run?.status })
  }],
  ['/api/touchstone/git/status', ['GET'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    return json({ ok: true, git: await getGitStatus(ctx, wsInfo.path) })
  }],
  ['/api/touchstone/git/sync', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await syncGit(ctx, wsInfo.path, { modelSelection: resolveModelSelection(ctx) })
    return json(result)
  }],
  ['/api/touchstone/bizline/enable', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const bizline = await setBizlineEnabled(wsInfo.path, data.bizlineId, Boolean(data.enabled))
    return json({ ok: true, bizline })
  }],
  ['/api/touchstone/bizline/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const bizline = await deleteBizline(wsInfo.path, data.bizlineId, { by: 'ui' })
    return json({ ok: true, bizline })
  }],
  ['/api/touchstone/bizline/restore', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const bizline = await restoreBizline(wsInfo.path, data.bizlineId)
    return json({ ok: true, bizline })
  }],
  ['/api/touchstone/bizlines/recycle', ['GET'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const items = await listRecycleBizlines(wsInfo.path)
    return json({ ok: true, items })
  }],
  ['/api/touchstone/bizline/rewrite-steps', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    if (!data.bizlineId) throw new StoreError('缺少 bizlineId')
    const meta = await getBizline(wsInfo.path, data.bizlineId)
    if (meta.deletedAt) throw new StoreError('业务线在回收站中，请先恢复后再改写', 'INVALID')
    const latest = await readVersion(wsInfo.path, meta.id, meta.latestVersion)
    const modelSelection = resolveModelSelection(ctx)
    if (!modelSelection) throw new StoreError('未配置可用模型，无法 AI 改写步骤', 'NO_MODEL')
    const prompt = buildRewritePrompt({ bizline: meta, version: latest, steps: latest.steps, instruction: String(data.instruction || ''), workspaceDir: wsInfo.path })
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir: wsInfo.path, prompt, modelSelection })
    const parsed = extractJson(reply)
    if (!parsed || !Array.isArray(parsed.steps)) {
      const hint = reply ? `：${String(reply).slice(0, 200)}` : '（模型调用无返回，通常为默认模型配置或 API Key 不可用）'
      throw new StoreError(`模型未返回可解析的改写步骤 JSON${hint}`, 'ANALYSIS_INVALID')
    }
    const normalized = normalizeSteps(parsed.steps, latest.steps)
    const diff = diffSteps(latest.steps, normalized)
    return json({ ok: true, summary: String(parsed.summary || ''), baseVersion: latest.version, steps: normalized, diff, diffSummary: summarizeDiff(diff) })
  }],
  ['/api/touchstone/config/environments', ['GET', 'POST'], async (ctx, request, url) => {
    if (request.method === 'GET') {
      const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
      return json({ ok: true, items: await listEnvironments(wsInfo.path) })
    }
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, item: await createEnvironment(wsInfo.path, data) })
  }],
  ['/api/touchstone/config/environments/update', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const item = await updateEnvironment(wsInfo.path, data.id, data.patch || data)
    return json({ ok: true, item })
  }],
  ['/api/touchstone/config/environments/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, ...(await deleteEnvironment(wsInfo.path, data.id)) })
  }],
  ['/api/touchstone/config/accounts', ['GET', 'POST'], async (ctx, request, url) => {
    if (request.method === 'GET') {
      const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
      return json({ ok: true, items: await listAccounts(wsInfo.path) })
    }
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, item: await createAccount(wsInfo.path, data) })
  }],
  ['/api/touchstone/config/accounts/update', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const item = await updateAccount(wsInfo.path, data.id, data.patch || data)
    return json({ ok: true, item })
  }],
  ['/api/touchstone/config/accounts/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, ...(await deleteAccount(wsInfo.path, data.id)) })
  }],
  ['/api/touchstone/config/materials', ['GET', 'POST'], async (ctx, request, url) => {
    if (request.method === 'GET') {
      const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
      const items = await listMaterials(wsInfo.path, { keyword: url.searchParams.get('keyword') || '' })
      return json({ ok: true, items, total: items.length })
    }
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, item: await createMaterial(wsInfo.path, data) })
  }],
  ['/api/touchstone/config/materials/file', ['GET', 'HEAD'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const id = url.searchParams.get('id')
    const { material, data } = await readMaterialFile(wsInfo.path, id)
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers: { 'content-type': material.mime || 'application/octet-stream' } })
    const filename = encodeURIComponent(material.fileName || `${id}.bin`)
    return new Response(data, {
      status: 200,
      headers: {
        'content-type': material.mime || 'application/octet-stream',
        'content-disposition': `inline; filename*=UTF-8''${filename}`,
        'content-security-policy': 'sandbox',
        'x-content-type-options': 'nosniff',
      },
    })
  }],
  ['/api/touchstone/config/materials/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, ...(await deleteMaterial(wsInfo.path, data.id, { force: Boolean(data.force) })) })
  }],
  ['/api/touchstone/config/menus', ['GET'], async (ctx, request, url) => {
    const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
    const result = await listMenus(wsInfo.path, {
      keyword: url.searchParams.get('keyword') || '', page: url.searchParams.get('page') || 1, pageSize: url.searchParams.get('pageSize') || 50,
    })
    return json({ ok: true, ...result })
  }],
  ['/api/touchstone/config/menus/sync', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const result = await startMenuSync(ctx, wsInfo.path, {
      accountId: data.accountId || undefined, apiPath: data.apiPath || undefined, modelSelection: resolveModelSelection(ctx),
    })
    return json({ ok: true, ...result })
  }],
  ['/api/touchstone/config/domains', ['GET', 'POST'], async (ctx, request, url) => {
    if (request.method === 'GET') {
      const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
      return json({ ok: true, items: await listDomains(wsInfo.path) })
    }
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, item: await createDomain(wsInfo.path, data) })
  }],
  ['/api/touchstone/config/domains/update', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const item = await updateDomain(wsInfo.path, data.id, data.patch || data)
    return json({ ok: true, item })
  }],
  ['/api/touchstone/config/domains/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, ...(await deleteDomain(wsInfo.path, data.id)) })
  }],
  ['/api/touchstone/config/rules', ['GET', 'POST'], async (ctx, request, url) => {
    if (request.method === 'GET') {
      const wsInfo = resolveWorkspace(ctx, url.searchParams.get('workspaceId'))
      const data = await listRules(wsInfo.path)
      return json({ ok: true, ...data })
    }
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, item: await createRule(wsInfo.path, data, 'ui') })
  }],
  ['/api/touchstone/config/rules/update', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    const item = await updateRule(wsInfo.path, data.id, data.patch || data, 'ui')
    return json({ ok: true, item })
  }],
  ['/api/touchstone/config/rules/delete', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const wsInfo = resolveWorkspace(ctx, data.workspaceId)
    return json({ ok: true, ...(await deleteRule(wsInfo.path, data.id, 'ui')) })
  }],
  ['/api/touchstone/workspace/create', ['POST'], async (ctx, request) => {
    const data = await body(request)
    const reg = registryOf(ctx)
    const path = String(data.path || '').trim()
    if (!path) throw new StoreError('缺少工作区目录路径')
    const workspace = await reg.create(path)
    return json({ ok: true, workspace: { workspaceId: workspace.id, title: workspace.title || workspace.id, path: reg.environments.mainDirectory(workspace.defaultEnvironmentId) } })
  }],
]

export function registerApiRoutes(ctx) {
  const connection = ctx.get('connection')
  if (!connection?.fetch?.register) return () => {}
  const disposers = []
  for (const [path, methods, handler] of routes) {
    disposers.push(connection.fetch.register({
      path,
      methods,
      requestBody: 'buffered',
      fetch: async (request) => {
        const url = new URL(request.url, 'http://localhost')
        try {
          return await handler(ctx, request, url)
        } catch (error) {
          if (error instanceof StoreError || error instanceof RunnerError) return fail(error)
          return fail(error)
        }
      },
    }))
  }
  return () => { for (const dispose of disposers) { try { dispose() } catch { /* ignore */ } } }
}
