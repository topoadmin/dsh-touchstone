import { randomUUID } from 'node:crypto'
import { mkdir, readFile, readdir, rename, unlink, writeFile, access } from 'node:fs/promises'
import { join } from 'node:path'
import { DATA_DIR } from './constants.js'

const locks = new Map()

export async function withLock(key, fn) {
  const prev = locks.get(key) ?? Promise.resolve()
  let release
  const next = new Promise(resolve => { release = resolve })
  locks.set(key, prev.then(() => next))
  await prev
  try {
    return await fn()
  } finally {
    release()
    if (locks.get(key) === next) locks.delete(key)
  }
}

async function exists(path) {
  try { await access(path); return true } catch { return false }
}

export function dataDir(workspaceDir) { return join(workspaceDir, DATA_DIR) }
export function bizlinesDir(ws) { return join(dataDir(ws), 'bizlines') }
export function versionsDir(ws, bizlineId) { return join(dataDir(ws), 'versions', bizlineId) }
export function runsDir(ws) { return join(dataDir(ws), 'runs') }
export function runDir(ws, runId) { return join(runsDir(ws), runId) }
export function syncFile(ws) { return join(dataDir(ws), 'sync.json') }
export function projectFile(ws) { return join(dataDir(ws), 'project.json') }
export function bizlineFile(ws, id) { return join(bizlinesDir(ws), `${id}.json`) }
export function versionFile(ws, bizlineId, version) { return join(versionsDir(ws, bizlineId), `v${version}.json`) }

export async function readJson(path, fallback = null) {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    if (error?.code === 'ENOENT') return fallback
    throw error
  }
}

export async function writeJsonAtomic(path, value) {
  await mkdir(join(path, '..'), { recursive: true })
  const tmp = `${path}.${process.pid}.${Date.now()}.tmp`
  await writeFile(tmp, JSON.stringify(value, null, 2), 'utf8')
  await rename(tmp, path)
}

export async function ensureProject(ws) {
  await mkdir(bizlinesDir(ws), { recursive: true })
  await mkdir(join(dataDir(ws), 'versions'), { recursive: true })
  await mkdir(runsDir(ws), { recursive: true })
  let project = await readJson(projectFile(ws))
  if (!project) {
    const now = new Date().toISOString()
    project = {
      version: 1,
      createdAt: now,
      updatedAt: now,
      settings: {
        runConcurrency: 1,
        stepTimeoutMs: 300000,
        healEnabled: true,
        maxHealPerRun: 1,
      },
    }
    await writeJsonAtomic(projectFile(ws), project)
  }
  return project
}

export async function getProject(ws) {
  return (await readJson(projectFile(ws))) ?? await ensureProject(ws)
}

export async function updateProjectSettings(ws, patch) {
  return withLock(`${ws}:project`, async () => {
    const project = await ensureProject(ws)
    project.settings = { ...project.settings, ...patch }
    project.updatedAt = new Date().toISOString()
    await writeJsonAtomic(projectFile(ws), project)
    return project
  })
}

export class StoreError extends Error {
  constructor(message, code = 'INVALID', details) {
    super(message)
    this.code = code
    this.details = details
  }
}

const STEP_STRING_FIELDS = ['title', 'goal', 'menu_name', 'entry_name', 'button_name', 'description', 'expected', 'page_path']

function normalizeStringIds(value) {
  if (!Array.isArray(value)) return []
  const out = []
  for (const raw of value) {
    if (raw === null || raw === undefined || typeof raw === 'boolean') continue
    const id = String(raw).trim()
    if (id && !out.includes(id)) out.push(id)
  }
  return out
}

export function normalizePrerequisites(value) {
  const out = []
  if (!Array.isArray(value)) return out
  const seen = new Set()
  for (const item of value) {
    if (!item || typeof item !== 'object') continue
    const key = String(item.key ?? '').trim().slice(0, 64)
    const label = String(item.label ?? '').trim().slice(0, 300)
    if (!key || !label || seen.has(key)) continue
    seen.add(key)
    const where = item.where_to_add && typeof item.where_to_add === 'object' ? item.where_to_add : (item.whereToAdd && typeof item.whereToAdd === 'object' ? item.whereToAdd : {})
    out.push({
      key,
      label,
      kind: String(item.kind ?? 'data').trim() || 'data',
      strategy: String(item.strategy ?? 'check').trim() || 'check',
      required: item.required !== undefined ? Boolean(item.required) : true,
      where_to_add: {
        page_path: String(where.page_path ?? where.pagePath ?? '').trim(),
        menu_name: String(where.menu_name ?? where.menuName ?? '').trim(),
        hint: String(where.hint ?? '').trim(),
      },
    })
  }
  return out
}

export function validateStepStages(steps, prerequisites = []) {
  const order = { prepare: 0, check: 1, test: 2 }
  let seenTest = false
  let last = -1
  const known = new Set((prerequisites ?? []).map(x => String(x?.key ?? '')).filter(Boolean))
  for (const [idx, step] of (steps ?? []).entries()) {
    const stage = ['prepare', 'check', 'test'].includes(step.stage) ? step.stage : 'test'
    if (stage === 'test') seenTest = true
    else if (seenTest) throw new StoreError(`第 ${idx + 1} 步（${step.title}）的 ${stage} 阶段必须排在业务测试步骤之前`)
    if (order[stage] < last) throw new StoreError(`第 ${idx + 1} 步（${step.title}）的阶段顺序应为 prepare → check → test`)
    last = order[stage]
    if (stage === 'prepare' || stage === 'check') {
      const keyField = stage === 'prepare' ? 'provides' : 'checks'
      const rawKeys = step.data_meta?.[keyField]
      const keys = Array.isArray(rawKeys) ? rawKeys : (rawKeys ? [rawKeys] : [])
      for (const key of keys) {
        const k = String(key ?? '').trim()
        if (k && !known.has(k)) throw new StoreError(`第 ${idx + 1} 步（${step.title}）引用的前置数据 key「${k}」未在业务线 prerequisites 中声明`)
      }
    }
  }
}

export function normalizeSteps(input, previousSteps = []) {
  if (!Array.isArray(input)) throw new StoreError('steps 必须是数组')
  const prevById = new Map((previousSteps ?? []).map(step => [step.id, step]))
  const usedIds = new Set()
  const steps = input.map((raw, index) => {
    if (!raw || typeof raw !== 'object') throw new StoreError(`第 ${index + 1} 个步骤必须是对象`)
    let id = typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : ''
    if (!id || usedIds.has(id)) {
      const base = prevById.get(id) ? id : `st_${randomUUID().replaceAll('-', '').slice(0, 10)}`
      id = usedIds.has(base) ? `st_${randomUUID().replaceAll('-', '').slice(0, 10)}` : base
    }
    usedIds.add(id)
    const step = { id }
    for (const field of STEP_STRING_FIELDS) step[field] = typeof raw[field] === 'string' ? raw[field] : ''
    if (!step.title) step.title = `步骤 ${index + 1}`
    step.stage = ['prepare', 'check', 'test'].includes(raw.stage) ? raw.stage : 'test'
    step.material_ids = normalizeStringIds(raw.material_ids ?? raw.materialIds)
    step.data_meta = raw.data_meta && typeof raw.data_meta === 'object' ? raw.data_meta : {}
    const execRaw = raw.exec && typeof raw.exec === 'object' ? raw.exec : {}
    const kind = execRaw.kind === 'terminal' ? 'terminal' : 'session'
    const exec = { kind }
    if (kind === 'terminal') {
      exec.command = typeof execRaw.command === 'string' ? execRaw.command.trim() : ''
      if (!exec.command) throw new StoreError(`步骤「${step.title}」使用终端通道但没有填写执行命令`)
      if (Number.isFinite(Number(execRaw.timeoutMs)) && Number(execRaw.timeoutMs) > 0) exec.timeoutMs = Number(execRaw.timeoutMs)
    } else {
      const prevExec = prevById.get(id)?.exec
      if (typeof execRaw.command === 'string' && execRaw.command.trim()) exec.command = execRaw.command.trim()
      else if (prevExec?.command) exec.command = prevExec.command
      if (Number.isFinite(Number(execRaw.timeoutMs)) && Number(execRaw.timeoutMs) > 0) exec.timeoutMs = Number(execRaw.timeoutMs)
    }
    step.exec = exec
    return step
  })
  return steps
}

export function diffSteps(oldSteps = [], newSteps = []) {
  const oldMap = new Map(oldSteps.map(s => [s.id, s]))
  const newMap = new Map(newSteps.map(s => [s.id, s]))
  const added = []
  const removed = []
  const modified = []
  for (const step of newSteps) {
    const old = oldMap.get(step.id)
    if (!old) { added.push({ id: step.id, title: step.title }); continue }
    const fields = []
    for (const field of [...STEP_STRING_FIELDS, 'stage']) {
      if ((old[field] ?? '') !== (step[field] ?? '')) fields.push(field)
    }
    if (JSON.stringify(old.data_meta ?? {}) !== JSON.stringify(step.data_meta ?? {})) fields.push('data_meta')
    if (JSON.stringify(old.material_ids ?? []) !== JSON.stringify(step.material_ids ?? [])) fields.push('material_ids')
    if (JSON.stringify(old.exec ?? {}) !== JSON.stringify(step.exec ?? {})) fields.push('exec')
    if (fields.length) modified.push({ id: step.id, title: step.title, fields })
  }
  for (const step of oldSteps) {
    if (!newMap.has(step.id)) removed.push({ id: step.id, title: step.title })
  }
  const oldOrder = oldSteps.map(s => s.id).filter(id => newMap.has(id))
  const newOrder = newSteps.map(s => s.id).filter(id => oldMap.has(id))
  const reordered = oldOrder.join(',') !== newOrder.join(',')
  const changed = added.length + removed.length + modified.length > 0 || reordered
  return { changed, added, removed, modified, reordered }
}

export function summarizeDiff(diff) {
  const parts = []
  if (diff.added.length) parts.push(`新增 ${diff.added.length} 步`)
  if (diff.removed.length) parts.push(`删除 ${diff.removed.length} 步`)
  if (diff.modified.length) parts.push(`修改 ${diff.modified.length} 步`)
  if (diff.reordered) parts.push('调整顺序')
  return parts.length ? parts.join('，') : '无步骤变化'
}

export async function listBizlines(ws) {
  await ensureProject(ws)
  const dir = bizlinesDir(ws)
  const files = (await readdir(dir)).filter(name => name.endsWith('.json'))
  const metas = []
  for (const file of files) {
    const meta = await readJson(join(dir, file))
    if (meta && !meta.deletedAt) metas.push(meta)
  }
  metas.sort((a, b) => (Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0)) || String(a.domain || '').localeCompare(String(b.domain || '')) || String(a.code || '').localeCompare(String(b.code || '')) || String(a.name).localeCompare(String(b.name)))
  return metas
}

export async function listRecycleBizlines(ws) {
  await ensureProject(ws)
  const dir = bizlinesDir(ws)
  const files = (await readdir(dir).catch(() => [])).filter(name => name.endsWith('.json'))
  const deleted = []
  for (const file of files) {
    const meta = await readJson(join(dir, file))
    if (meta?.deletedAt) deleted.push(meta)
  }
  deleted.sort((a, b) => String(b.deletedAt || '').localeCompare(String(a.deletedAt || '')))
  return deleted
}

export async function getBizline(ws, bizlineId) {
  const meta = await readJson(bizlineFile(ws, bizlineId))
  if (!meta) throw new StoreError(`业务线不存在：${bizlineId}`, 'NOT_FOUND')
  return meta
}

export async function saveBizline(ws, meta) {
  meta.updatedAt = new Date().toISOString()
  await writeJsonAtomic(bizlineFile(ws, meta.id), meta)
  return meta
}

export async function readVersion(ws, bizlineId, version) {
  const data = await readJson(versionFile(ws, bizlineId, version))
  if (!data) throw new StoreError(`版本不存在：${bizlineId} v${version}`, 'NOT_FOUND')
  return data
}

export async function listVersions(ws, bizlineId) {
  const dir = versionsDir(ws, bizlineId)
  if (!(await exists(dir))) return []
  const files = (await readdir(dir)).filter(name => /^v\d+\.json$/.test(name))
  const versions = []
  for (const file of files) {
    const data = await readJson(join(dir, file))
    if (data) versions.push(data)
  }
  versions.sort((a, b) => b.version - a.version)
  return versions
}

export async function createBizline(ws, input) {
  const name = String(input?.name ?? '').trim()
  if (!name) throw new StoreError('业务线名称不能为空')
  const steps = normalizeSteps(input.steps?.length ? input.steps : [{
    title: '步骤 1',
    goal: '请补充这一步要验证的业务目标',
    description: '',
    expected: '',
    stage: 'test',
    exec: { kind: 'session' },
  }])
  return withLock(`${ws}:bizline:new`, async () => {
    await ensureProject(ws)
    const now = new Date().toISOString()
    const id = `bl_${randomUUID().replaceAll('-', '').slice(0, 10)}`
    const prerequisites = normalizePrerequisites(input.prerequisites)
    validateStepStages(steps, prerequisites)
    const existingMetas = await listBizlines(ws)
    let code = String(input.code ?? '').trim()
    if (!code) {
      let max = 0
      for (const m of existingMetas) {
        const match = /^R(\d+)$/i.exec(String(m.code || ''))
        if (match) max = Math.max(max, Number(match[1]))
      }
      code = `R${String(max + 1).padStart(2, '0')}`
    }
    const maxSort = existingMetas.reduce((acc, m) => Math.max(acc, Number(m.sortOrder ?? 0)), 0)
    const meta = {
      id,
      code,
      name,
      domain: String(input.domain ?? '').trim() || '未分组',
      domainCode: String(input.domainCode ?? '').trim(),
      description: String(input.description ?? '').trim(),
      dependencies: String(input.dependencies ?? '').trim(),
      criteria: String(input.criteria ?? '').trim(),
      cleanup: String(input.cleanup ?? '').trim(),
      prerequisites,
      enabled: input.enabled !== undefined ? Boolean(input.enabled) : true,
      sortOrder: Number.isFinite(Number(input.sortOrder)) ? Number(input.sortOrder) : maxSort + 1,
      deletedAt: null,
      deletedBy: '',
      createdAt: now,
      updatedAt: now,
      activeVersion: 1,
      latestVersion: 1,
      impacted: null,
      lastRun: null,
    }
    const version = {
      bizlineId: id,
      version: 1,
      status: 'active',
      source: input.source || 'manual',
      note: String(input.note ?? '').trim() || '初始版本',
      baseVersion: null,
      createdAt: now,
      createdBy: input.createdBy || 'user',
      steps,
      analysis: null,
    }
    await writeJsonAtomic(versionFile(ws, id, 1), version)
    await saveBizline(ws, meta)
    return { bizline: meta, version, diff: { changed: true, added: steps.map(s => ({ id: s.id, title: s.title })), removed: [], modified: [], reordered: false } }
  })
}

export async function applySteps(ws, options) {
  const { bizlineId, baseVersion, steps, note, source = 'manual', createdBy = 'user', analysis = null } = options
  if (!bizlineId) throw new StoreError('缺少 bizline_id')
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    if (meta.deletedAt) throw new StoreError('业务线在回收站中，请先恢复后再编辑', 'INVALID')
    const latest = await readVersion(ws, bizlineId, meta.latestVersion)
    const base = Number(baseVersion)
    if (!Number.isInteger(base)) throw new StoreError('base_version 必须是整数')
    if (base !== meta.latestVersion) {
      throw new StoreError(`版本冲突：当前最新版本是 v${meta.latestVersion}，请先重新读取后再提交`, 'VERSION_CONFLICT', { latestVersion: meta.latestVersion })
    }
    const normalized = normalizeSteps(steps, latest.steps)
    validateStepStages(normalized, meta.prerequisites ?? [])
    const diff = diffSteps(latest.steps, normalized)
    const now = new Date().toISOString()
    const nextVersion = meta.latestVersion + 1
    const version = {
      bizlineId,
      version: nextVersion,
      status: 'proposed',
      source,
      note: String(note ?? '').trim() || (source === 'self_heal' ? '自愈建议' : source === 'git' ? 'Git 影响调整' : '修改步骤'),
      baseVersion: latest.version,
      createdAt: now,
      createdBy,
      steps: normalized,
      analysis,
    }
    await writeJsonAtomic(versionFile(ws, bizlineId, nextVersion), version)
    meta.latestVersion = nextVersion
    meta.updatedAt = now
    await saveBizline(ws, meta)
    return { bizline: meta, version, diff, summary: summarizeDiff(diff) }
  })
}

export async function activateVersion(ws, bizlineId, versionNumber) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    const target = await readVersion(ws, bizlineId, Number(versionNumber))
    if (target.status === 'dismissed') throw new StoreError('该版本已被忽略，不能设为生效')
    if (meta.activeVersion === target.version) return { bizline: meta, version: target }
    const previous = await readVersion(ws, bizlineId, meta.activeVersion)
    if (previous.status === 'active') {
      previous.status = 'archived'
      await writeJsonAtomic(versionFile(ws, bizlineId, previous.version), previous)
    }
    target.status = 'active'
    target.activatedAt = new Date().toISOString()
    await writeJsonAtomic(versionFile(ws, bizlineId, target.version), target)
    meta.activeVersion = target.version
    meta.updatedAt = new Date().toISOString()
    await saveBizline(ws, meta)
    return { bizline: meta, version: target, previousVersion: previous.version }
  })
}

export async function dismissVersion(ws, bizlineId, versionNumber) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    const target = await readVersion(ws, bizlineId, Number(versionNumber))
    if (target.status === 'active') throw new StoreError('生效版本不能忽略')
    if (target.status === 'dismissed') return { bizline: meta, version: target }
    target.status = 'dismissed'
    await writeJsonAtomic(versionFile(ws, bizlineId, target.version), target)
    return { bizline: meta, version: target }
  })
}

export async function updateBizlineMeta(ws, bizlineId, patch) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    for (const field of ['name', 'domain', 'domainCode', 'description', 'dependencies', 'criteria', 'cleanup', 'code']) {
      if (patch[field] !== undefined) meta[field] = String(patch[field] ?? '').trim()
    }
    if (patch.enabled !== undefined) meta.enabled = Boolean(patch.enabled)
    if (patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))) meta.sortOrder = Number(patch.sortOrder)
    if (patch.prerequisites !== undefined) meta.prerequisites = normalizePrerequisites(patch.prerequisites)
    if (patch.name !== undefined && !meta.name) throw new StoreError('业务线名称不能为空')
    if (!meta.domain) meta.domain = '未分组'
    await saveBizline(ws, meta)
    return meta
  })
}

export async function setBizlineEnabled(ws, bizlineId, enabled) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    if (meta.deletedAt) throw new StoreError('业务线在回收站中，请先恢复后再操作', 'INVALID')
    meta.enabled = Boolean(enabled)
    await saveBizline(ws, meta)
    return meta
  })
}

export async function deleteBizline(ws, bizlineId, options = {}) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    if (meta.deletedAt) return meta
    meta.deletedAt = new Date().toISOString()
    meta.deletedBy = String(options.by ?? 'user')
    await saveBizline(ws, meta)
    return meta
  })
}

export async function restoreBizline(ws, bizlineId) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    meta.deletedAt = null
    meta.deletedBy = ''
    await saveBizline(ws, meta)
    return meta
  })
}

export async function markImpacted(ws, bizlineId, impact) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    const meta = await getBizline(ws, bizlineId)
    meta.impacted = impact
    await saveBizline(ws, meta)
    return meta
  })
}

export async function clearImpacted(ws, bizlineId) {
  return markImpacted(ws, bizlineId, null)
}

export async function updateLastRun(ws, bizlineId, lastRun) {
  return withLock(`${ws}:bizline:${bizlineId}`, async () => {
    try {
      const meta = await getBizline(ws, bizlineId)
      meta.lastRun = lastRun
      await saveBizline(ws, meta)
    } catch {
      // 业务线可能已被删除；忽略
    }
  })
}

export async function readSync(ws) {
  return (await readJson(syncFile(ws))) ?? { lastSyncCommit: null, lastSyncAt: null, lastBranch: null, lastResult: null }
}

export async function writeSync(ws, data) {
  await writeJsonAtomic(syncFile(ws), data)
  return data
}

export async function createRunRecord(ws, run) {
  await mkdir(runDir(ws, run.id), { recursive: true })
  await writeJsonAtomic(join(runDir(ws, run.id), 'run.json'), run)
  return run
}

export async function readRun(ws, runId) {
  const run = await readJson(join(runDir(ws, runId), 'run.json'))
  if (!run) throw new StoreError(`运行记录不存在：${runId}`, 'NOT_FOUND')
  return run
}

export async function saveRunRecord(ws, run) {
  await writeJsonAtomic(join(runDir(ws, run.id), 'run.json'), run)
  return run
}

export async function listRuns(ws, bizlineId) {
  await ensureProject(ws)
  const dir = runsDir(ws)
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => [])
  const runs = []
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const run = await readJson(join(dir, entry.name, 'run.json'))
    if (run && (!bizlineId || run.bizlineId === bizlineId)) runs.push(run)
  }
  runs.sort((a, b) => String(b.startedAt).localeCompare(String(a.startedAt)))
  return runs
}

export async function writeRunEvidence(ws, runId, filename, text) {
  const dir = join(runDir(ws, runId), 'evidence')
  await mkdir(dir, { recursive: true })
  const path = join(dir, filename)
  await writeFile(path, String(text ?? '').slice(0, 300000), 'utf8')
  return `evidence/${filename}`
}

export { exists }
