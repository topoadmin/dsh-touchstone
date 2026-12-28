import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import {
  applySteps, getBizline, listBizlines, markImpacted, readSync, readVersion, writeSync,
} from './store.js'
import {
  buildGitImpactPrompt, extractJson, resolveModelSelection, runAnalysisPrompt,
} from './analysis.js'
import { readMenus } from './config-store.js'

const execFileAsync = promisify(execFile)
const syncRunning = new Map()

async function git(workspaceDir, args, timeout = 15000) {
  const { stdout } = await execFileAsync('git', args, {
    cwd: workspaceDir,
    windowsHide: true,
    timeout,
    maxBuffer: 8 * 1024 * 1024,
  })
  return stdout.trim()
}

export function isGitSyncing(workspaceDir) {
  return syncRunning.has(workspaceDir)
}

export async function getGitStatus(ctx, workspaceDir, options = {}) {
  const { initialize = true } = options
  let isGit = false
  try {
    isGit = (await git(workspaceDir, ['rev-parse', '--is-inside-work-tree'])) === 'true'
  } catch {
    isGit = false
  }
  if (!isGit) {
    return { isGit: false, head: null, branch: null, lastSyncCommit: null, lastSyncAt: null, pending: false, commitCount: 0, commits: [], lastResult: null, syncing: false }
  }
  let head = null
  try { head = await git(workspaceDir, ['rev-parse', 'HEAD']) } catch { head = null }
  let branch = null
  try {
    branch = await git(workspaceDir, ['rev-parse', '--abbrev-ref', 'HEAD'])
  } catch { branch = null }
  if (branch === 'HEAD') branch = head ? head.slice(0, 7) : null
  let sync = await readSync(workspaceDir)
  let initialized = false
  let reset = false

  if (head && !sync.lastSyncCommit && initialize) {
    sync = {
      ...sync,
      lastSyncCommit: head,
      lastSyncAt: new Date().toISOString(),
      lastBranch: branch,
    }
    await writeSync(workspaceDir, sync)
    initialized = true
  } else if (head && sync.lastSyncCommit) {
    try {
      await git(workspaceDir, ['cat-file', '-e', `${sync.lastSyncCommit}^{commit}`])
    } catch {
      sync = {
        ...sync,
        lastSyncCommit: head,
        lastSyncAt: new Date().toISOString(),
        lastBranch: branch,
        lastResult: {
          type: 'reset',
          at: new Date().toISOString(),
          summary: '原来的同步点提交已不存在（可能是历史改写），已重置为当前 HEAD',
          affected: [],
        },
      }
      await writeSync(workspaceDir, sync)
      reset = true
    }
  }

  const pending = Boolean(head && sync.lastSyncCommit && head !== sync.lastSyncCommit)
  let commitCount = 0
  let commits = []
  if (pending) {
    try {
      commitCount = Number(await git(workspaceDir, ['rev-list', '--count', `${sync.lastSyncCommit}..${head}`])) || 0
    } catch { commitCount = 0 }
    try {
      commits = (await git(workspaceDir, ['log', '--oneline', '--no-decorate', '-n', '15', `${sync.lastSyncCommit}..${head}`]))
        .split(/\r?\n/).filter(Boolean)
    } catch { commits = [] }
  }
  return {
    isGit: true,
    head,
    branch,
    lastSyncCommit: sync.lastSyncCommit,
    lastSyncAt: sync.lastSyncAt,
    pending,
    commitCount,
    commits,
    lastResult: sync.lastResult ?? null,
    initialized,
    reset,
    syncing: isGitSyncing(workspaceDir),
  }
}

export async function syncGit(ctx, workspaceDir, options = {}) {
  const status = await getGitStatus(ctx, workspaceDir)
  if (!status.isGit) return { ok: false, code: 'NOT_GIT', message: '当前工作区不是 Git 仓库' }
  if (!status.pending) {
    const metas = await listBizlines(workspaceDir)
    return {
      ok: true,
      upToDate: true,
      status,
      summary: status.lastResult?.summary || '没有新的代码提交',
      affected: [],
      impactedBizlines: metas.filter(m => m.impacted).map(m => ({ bizlineId: m.id, name: m.name, impacted: m.impacted })),
    }
  }
  const modelSelection = resolveModelSelection(ctx, options.modelSelection)
  if (!modelSelection) {
    return { ok: false, code: 'NO_MODEL', message: '未配置可用模型，无法分析代码变更影响；请先在 dsh 中设置默认模型', status }
  }
  const from = status.lastSyncCommit
  const to = status.head
  let commits = ''
  let diffStat = ''
  try {
    commits = await git(workspaceDir, ['log', '--oneline', '--no-decorate', '-n', '50', `${from}..${to}`])
  } catch { commits = status.commits.join('\n') }
  try {
    diffStat = (await git(workspaceDir, ['diff', '--stat', `${from}..${to}`])).slice(0, 12000)
    const names = (await git(workspaceDir, ['diff', '--name-only', `${from}..${to}`])).slice(0, 6000)
    diffStat = `${diffStat}\n\nChanged files:\n${names}`
  } catch { diffStat = '' }

  const metas = await listBizlines(workspaceDir)
  const bizlinesWithSteps = []
  for (const meta of metas) {
    try {
      const latest = await readVersion(workspaceDir, meta.id, meta.latestVersion)
      bizlinesWithSteps.push({ ...meta, steps: latest.steps })
    } catch {
      bizlinesWithSteps.push({ ...meta, steps: [] })
    }
  }

  let menuMap = ''
  try {
    const menus = await readMenus(workspaceDir)
    menuMap = (menus.items || []).slice(0, 250)
      .map(p => `- ${p.menuChain || p.name || ''} => ${p.routePath || ''}${p.component ? ` [${p.component}]` : ''}`)
      .join('\n')
  } catch { menuMap = '' }
  const prompt = buildGitImpactPrompt({ commits, diffStat, bizlines: bizlinesWithSteps, workspaceDir, menuMap })
  let analysis
  try {
    const { reply } = await runAnalysisPrompt(ctx, { workspaceDir, prompt, modelSelection, signal: options.signal })
    analysis = extractJson(reply)
  } catch (error) {
    return { ok: false, code: 'ANALYSIS_FAILED', message: `代码变更影响分析失败：${error?.message ?? error}`, status }
  }
  if (!analysis || !Array.isArray(analysis.affected)) {
    return { ok: false, code: 'ANALYSIS_INVALID', message: '模型未返回可解析的影响分析结果（缺少 affected 数组）', status }
  }

  const summary = typeof analysis.summary === 'string' ? analysis.summary : ''
  const now = new Date().toISOString()
  const affected = []
  for (const entry of analysis.affected) {
    if (!entry || typeof entry.bizlineId !== 'string') continue
    let meta
    try { meta = await getBizline(workspaceDir, entry.bizlineId) } catch { continue }
    const reason = typeof entry.reason === 'string' ? entry.reason : ''
    let proposalVersion = null
    if (Array.isArray(entry.updatedSteps) && entry.updatedSteps.length > 0) {
      try {
        const applied = await applySteps(workspaceDir, {
          bizlineId: meta.id,
          baseVersion: meta.latestVersion,
          steps: entry.updatedSteps,
          note: `Git 改动影响：${reason || summary || '步骤需调整'}`,
          source: 'git',
          createdBy: 'git-sync',
          analysis: { commit: to, from, reason, summary },
        })
        proposalVersion = applied.version.version
      } catch (error) {
        affected.push({ bizlineId: meta.id, name: meta.name, reason, proposalVersion: null, applyError: String(error?.message ?? error) })
        continue
      }
    }
    await markImpacted(workspaceDir, meta.id, { commit: to, from, at: now, reason, summary, proposalVersion })
    affected.push({ bizlineId: meta.id, name: meta.name, reason, proposalVersion })
  }

  const lastResult = {
    type: 'sync',
    at: now,
    from,
    to,
    branch: status.branch,
    commitCount: status.commitCount,
    summary,
    affected,
  }
  const sync = await readSync(workspaceDir)
  sync.lastSyncCommit = to
  sync.lastSyncAt = now
  sync.lastBranch = status.branch
  sync.lastResult = lastResult
  await writeSync(workspaceDir, sync)
  const nextStatus = await getGitStatus(ctx, workspaceDir, { initialize: false })
  return { ok: true, upToDate: false, status: nextStatus, summary, affected, affectedBizlines: affected.map(a => a.bizlineId) }
}

export function triggerGitSync(ctx, workspaceDir, options = {}) {
  let promise = syncRunning.get(workspaceDir)
  if (!promise) {
    promise = syncGit(ctx, workspaceDir, options).finally(() => { syncRunning.delete(workspaceDir) })
    syncRunning.set(workspaceDir, promise)
  }
  if (options.wait) return promise
  promise.catch(() => {})
  return null
}

export function waitGitSync(workspaceDir) {
  return syncRunning.get(workspaceDir) ?? Promise.resolve(null)
}
