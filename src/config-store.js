import { randomUUID, createHash } from 'node:crypto'
import { chmod, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import {
  StoreError, dataDir, withLock, readJson, writeJsonAtomic, listBizlines, readVersion, ensureProject,
} from './store.js'

const nowIso = () => new Date().toISOString()
const newId = (prefix, len = 10) => `${prefix}_${randomUUID().replaceAll('-', '').slice(0, len)}`

export function configDir(ws) { return join(dataDir(ws), 'config') }
export function environmentsFile(ws) { return join(configDir(ws), 'environments.json') }
export function accountsFile(ws) { return join(configDir(ws), 'accounts.json') }
export function materialsFile(ws) { return join(configDir(ws), 'materials.json') }
export function domainsFile(ws) { return join(configDir(ws), 'domains.json') }
export function rulesFile(ws) { return join(configDir(ws), 'rules.json') }
export function menusFile(ws) { return join(dataDir(ws), 'menus.json') }
export function secretsLocalFile(ws) { return join(dataDir(ws), 'secrets.local.json') }
export function materialsRoot(ws) { return join(dataDir(ws), 'materials') }

async function readConfigJson(path, fallback) {
  const data = await readJson(path, null)
  if (!data || typeof data !== 'object') return fallback
  if (!Array.isArray(data.items)) data.items = Array.isArray(fallback.items) ? fallback.items : []
  return data
}

// ---------------- 被测地址 ----------------
export async function listEnvironments(ws) {
  const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] })
  data.items.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  return data.items
}

function normalizeEnvInput(input, partial = false) {
  const out = {}
  if (!partial || input.name !== undefined) out.name = String(input.name ?? '').trim()
  if (!partial || input.kind !== undefined) {
    const kind = String(input.kind ?? 'pc').trim().toLowerCase()
    if (!['pc', 'h5'].includes(kind)) throw new StoreError('被测地址类型 kind 只能为 pc 或 h5')
    out.kind = kind
  }
  if (!partial || input.baseUrl !== undefined) {
    const baseUrl = String(input.baseUrl ?? '').trim()
    if (baseUrl && !/^https?:\/\//i.test(baseUrl)) throw new StoreError('被测地址必须以 http:// 或 https:// 开头')
    out.baseUrl = baseUrl
  }
  if (!partial || input.description !== undefined) out.description = String(input.description ?? '').trim()
  if (!partial || input.isActive !== undefined) out.isActive = input.isActive !== undefined ? Boolean(input.isActive) : true
  return out
}

export async function createEnvironment(ws, input) {
  return withLock(`${ws}:config:env`, async () => {
    const item = { id: newId('env'), ...normalizeEnvInput(input), createdAt: nowIso(), updatedAt: nowIso() }
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] })
    data.items.push(item)
    await writeJsonAtomic(environmentsFile(ws), data)
    return item
  })
}

export async function updateEnvironment(ws, id, patch) {
  return withLock(`${ws}:config:env`, async () => {
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] })
    const item = data.items.find(x => x.id === id)
    if (!item) throw new StoreError(`被测地址不存在：${id}`, 'NOT_FOUND')
    Object.assign(item, normalizeEnvInput(patch || {}, true), { updatedAt: nowIso() })
    await writeJsonAtomic(environmentsFile(ws), data)
    return item
  })
}

export async function deleteEnvironment(ws, id) {
  return withLock(`${ws}:config:env`, async () => {
    const data = await readConfigJson(environmentsFile(ws), { version: 1, items: [] })
    const idx = data.items.findIndex(x => x.id === id)
    if (idx < 0) throw new StoreError(`被测地址不存在：${id}`, 'NOT_FOUND')
    data.items.splice(idx, 1)
    await writeJsonAtomic(environmentsFile(ws), data)
    return { deleted: true, id }
  })
}

export function selectActiveEnvironment(items) {
  const active = (items || []).filter(e => e.isActive && String(e.baseUrl || '').trim())
  return active.find(e => e.kind === 'pc') ?? active[0] ?? null
}

// ---------------- 本地密钥文件 ----------------
export async function readSecrets(ws) {
  const data = await readJson(secretsLocalFile(ws), null)
  if (!data || typeof data !== 'object' || typeof data.secrets !== 'object') return {}
  return data.secrets
}

export async function writeSecrets(ws, secrets) {
  const path = secretsLocalFile(ws)
  await writeJsonAtomic(path, { version: 1, secrets: secrets || {} })
  try { await chmod(path, 0o600) } catch { /* Windows 忽略 */ }
}

// ---------------- 测试账号本 ----------------
export function passwordRefFor(accountId) {
  return `TOUCHSTONE_ACCOUNT_${String(accountId).toUpperCase().replace(/[^A-Z0-9]/g, '_')}_PASSWORD`
}

export async function listAccounts(ws) {
  const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] })
  const secrets = await readSecrets(ws)
  data.items.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))
  return data.items.map(item => ({ ...item, hasPassword: Boolean(secrets[item.passwordRef || passwordRefFor(item.id)]) }))
}

export async function activeAccountsWithSecrets(ws) {
  const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] })
  const secrets = await readSecrets(ws)
  return data.items.filter(a => a.isActive !== false).map(a => ({
    id: a.id,
    roleLabel: a.roleLabel || '',
    username: a.username || '',
    password: secrets[a.passwordRef || passwordRefFor(a.id)] || '',
    note: a.note || '',
    isActive: true,
  }))
}

export async function createAccount(ws, input) {
  return withLock(`${ws}:config:accounts`, async () => {
    const username = String(input.username ?? '').trim()
    if (!username) throw new StoreError('账号用户名不能为空')
    const id = newId('acc', 8)
    const passwordRef = passwordRefFor(id)
    const item = {
      id,
      roleLabel: String(input.roleLabel ?? '').trim(),
      username,
      passwordRef,
      note: String(input.note ?? '').trim(),
      isActive: input.isActive !== undefined ? Boolean(input.isActive) : true,
      createdAt: nowIso(),
      updatedAt: nowIso(),
    }
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] })
    data.items.push(item)
    await writeJsonAtomic(accountsFile(ws), data)
    const password = String(input.password ?? '')
    if (password) {
      const secrets = await readSecrets(ws)
      secrets[passwordRef] = password
      await writeSecrets(ws, secrets)
    }
    return { ...item, hasPassword: Boolean(password) }
  })
}

export async function updateAccount(ws, id, patch = {}) {
  return withLock(`${ws}:config:accounts`, async () => {
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] })
    const item = data.items.find(x => x.id === id)
    if (!item) throw new StoreError(`测试账号不存在：${id}`, 'NOT_FOUND')
    for (const field of ['roleLabel', 'username', 'note']) {
      if (patch[field] !== undefined) item[field] = String(patch[field] ?? '').trim()
    }
    if (!item.username) throw new StoreError('账号用户名不能为空')
    if (patch.isActive !== undefined) item.isActive = Boolean(patch.isActive)
    item.updatedAt = nowIso()
    await writeJsonAtomic(accountsFile(ws), data)
    const passwordRef = item.passwordRef || passwordRefFor(item.id)
    item.passwordRef = passwordRef
    const secrets = await readSecrets(ws)
    let changed = false
    if (patch.clearPassword) {
      delete secrets[passwordRef]
      changed = true
    } else if (typeof patch.password === 'string' && patch.password !== '') {
      secrets[passwordRef] = patch.password
      changed = true
    }
    if (changed) await writeSecrets(ws, secrets)
    return { ...item, hasPassword: Boolean(secrets[passwordRef]) }
  })
}

export async function deleteAccount(ws, id) {
  return withLock(`${ws}:config:accounts`, async () => {
    const data = await readConfigJson(accountsFile(ws), { version: 1, items: [] })
    const idx = data.items.findIndex(x => x.id === id)
    if (idx < 0) throw new StoreError(`测试账号不存在：${id}`, 'NOT_FOUND')
    const [removed] = data.items.splice(idx, 1)
    await writeJsonAtomic(accountsFile(ws), data)
    const secrets = await readSecrets(ws)
    const ref = removed.passwordRef || passwordRefFor(removed.id)
    if (secrets[ref] !== undefined) {
      delete secrets[ref]
      await writeSecrets(ws, secrets)
    }
    return { deleted: true, id }
  })
}

// ---------------- 测试素材库 ----------------
const MATERIAL_MAX_BYTES = 100 * 1024 * 1024

function sanitizeFileName(name) {
  const base = String(name || '').replaceAll('\\', '/').split('/').pop() || ''
  const cleaned = base.replace(/[<>:"|?*\x00-\x1f]/g, '_').trim()
  return cleaned.slice(0, 180) || 'file.bin'
}

export async function listMaterials(ws, options = {}) {
  const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] })
  const keyword = String(options.keyword || '').trim().toLowerCase()
  let items = data.items
  if (keyword) {
    items = items.filter(m => [m.name, m.usageDesc, m.fileName, m.uploadFileName].some(v => String(v || '').toLowerCase().includes(keyword)))
  }
  items = [...items].sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')))
  return items
}

export async function createMaterial(ws, input) {
  return withLock(`${ws}:config:materials`, async () => {
    const contentBase64 = String(input.contentBase64 ?? '')
    if (!contentBase64) throw new StoreError('缺少上传文件内容')
    let buffer
    try { buffer = Buffer.from(contentBase64, 'base64') } catch { throw new StoreError('文件内容不是合法的 base64') }
    if (!buffer.length) throw new StoreError('上传文件为空')
    if (buffer.length > MATERIAL_MAX_BYTES) throw new StoreError('上传文件超过 100 MB 限制')
    const originalName = sanitizeFileName(input.fileName)
    const id = newId('mat', 10)
    const dir = join(materialsRoot(ws), id)
    await mkdir(dir, { recursive: true })
    await writeFile(join(dir, originalName), buffer)
    const sha256 = createHash('sha256').update(buffer).digest('hex')
    const item = {
      id,
      legacyId: null,
      name: String(input.name ?? '').trim() || originalName,
      usageDesc: String(input.usageDesc ?? '').trim(),
      fileName: originalName,
      uploadFileName: sanitizeFileName(input.uploadFileName || '') === 'file.bin' && !input.uploadFileName ? '' : String(input.uploadFileName ?? '').trim(),
      mime: String(input.mime ?? '').trim() || 'application/octet-stream',
      size: buffer.length,
      sha256,
      storedPath: `materials/${id}/${originalName}`,
      source: String(input.source ?? 'upload'),
      createdAt: nowIso(),
    }
    const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] })
    data.items.push(item)
    await writeJsonAtomic(materialsFile(ws), data)
    return item
  })
}

export function materialLocalPath(ws, material) {
  const rel = String(material?.storedPath || '').replaceAll('\\', '/')
  if (!rel) throw new StoreError('素材缺少存储路径')
  const root = resolve(materialsRoot(ws))
  const full = resolve(dataDir(ws), ...rel.split('/'))
  const r = relative(root, full)
  if (r.startsWith('..') || resolve(r) === r) throw new StoreError('素材路径非法')
  return full
}

export async function getMaterial(ws, id) {
  const items = await listMaterials(ws)
  const material = items.find(m => m.id === id)
  if (!material) throw new StoreError(`素材不存在：${id}`, 'NOT_FOUND')
  return material
}

export async function readMaterialFile(ws, id) {
  const material = await getMaterial(ws, id)
  const path = materialLocalPath(ws, material)
  try { return { material, data: await readFile(path) } } catch (error) {
    if (error?.code === 'ENOENT') throw new StoreError('素材文件已丢失（仅本地保存，未随 Git 同步）', 'NOT_FOUND')
    throw error
  }
}

export async function materialUsage(ws, materialId) {
  const usage = []
  const metas = await listBizlines(ws)
  for (const meta of metas) {
    let version
    try { version = await readVersion(ws, meta.id, meta.activeVersion) } catch { continue }
    for (const step of version.steps || []) {
      if (Array.isArray(step.material_ids) && step.material_ids.includes(materialId)) {
        usage.push({ bizlineId: meta.id, bizlineName: meta.name, stepId: step.id, title: step.title })
      }
    }
  }
  return usage
}

export async function deleteMaterial(ws, id, options = {}) {
  return withLock(`${ws}:config:materials`, async () => {
    const data = await readConfigJson(materialsFile(ws), { version: 1, items: [] })
    const material = data.items.find(m => m.id === id)
    if (!material) throw new StoreError(`素材不存在：${id}`, 'NOT_FOUND')
    const usage = await materialUsage(ws, id)
    if (usage.length && !options.force) {
      throw new StoreError(`素材仍被 ${usage.length} 个步骤引用，请确认强制删除`, 'IN_USE', { referencedBy: usage })
    }
    data.items = data.items.filter(m => m.id !== id)
    await writeJsonAtomic(materialsFile(ws), data)
    try { await rm(join(materialsRoot(ws), id), { recursive: true, force: true }) } catch { /* ignore */ }
    return { deleted: true, id, referencedBy: usage }
  })
}

// ---------------- 业务域 ----------------
export async function listDomains(ws) {
  const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] })
  data.items.sort((a, b) => (Number(a.sortOrder ?? 0) - Number(b.sortOrder ?? 0)) || String(a.code || '').localeCompare(String(b.code || '')))
  return data.items
}

export async function createDomain(ws, input) {
  return withLock(`${ws}:config:domains`, async () => {
    const name = String(input.name ?? '').trim()
    if (!name) throw new StoreError('业务域名称不能为空')
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] })
    const code = String(input.code ?? '').trim() || String.fromCharCode(65 + (data.items.length % 26))
    const maxSort = data.items.reduce((acc, d) => Math.max(acc, Number(d.sortOrder ?? 0)), -1)
    const item = { id: newId('dom', 8), code, name, sortOrder: maxSort + 1, description: String(input.description ?? '').trim() }
    data.items.push(item)
    await writeJsonAtomic(domainsFile(ws), data)
    return item
  })
}

export async function updateDomain(ws, id, patch = {}) {
  return withLock(`${ws}:config:domains`, async () => {
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] })
    const item = data.items.find(d => d.id === id)
    if (!item) throw new StoreError(`业务域不存在：${id}`, 'NOT_FOUND')
    for (const field of ['code', 'name', 'description']) {
      if (patch[field] !== undefined) item[field] = String(patch[field] ?? '').trim()
    }
    if (!item.name) throw new StoreError('业务域名称不能为空')
    if (patch.sortOrder !== undefined && Number.isFinite(Number(patch.sortOrder))) item.sortOrder = Number(patch.sortOrder)
    await writeJsonAtomic(domainsFile(ws), data)
    return item
  })
}

export async function deleteDomain(ws, id) {
  return withLock(`${ws}:config:domains`, async () => {
    const data = await readConfigJson(domainsFile(ws), { version: 1, items: [] })
    const idx = data.items.findIndex(d => d.id === id)
    if (idx < 0) throw new StoreError(`业务域不存在：${id}`, 'NOT_FOUND')
    const [removed] = data.items.splice(idx, 1)
    await writeJsonAtomic(domainsFile(ws), data)
    return { deleted: true, id, removed }
  })
}

// ---------------- 项目规则库 ----------------
function normalizeKeywords(value) {
  const raw = Array.isArray(value) ? value : String(value ?? '').split(/[\n,，]/)
  return [...new Set(raw.map(x => String(x ?? '').trim()).filter(Boolean))]
}

function normalizeTrigger(value) {
  return String(value ?? '').trim() === 'keywords' ? 'keywords' : 'always_on'
}

export async function readRulesData(ws) {
  const data = await readJson(rulesFile(ws), null)
  if (!data || typeof data !== 'object') return { version: 1, items: [], revisions: [] }
  return { version: 1, items: Array.isArray(data.items) ? data.items : [], revisions: Array.isArray(data.revisions) ? data.revisions : [] }
}

export async function listRules(ws, options = {}) {
  return readRulesData(ws)
}

export async function createRule(ws, input, actor = 'user') {
  return withLock(`${ws}:config:rules`, async () => {
    const title = String(input.title ?? '').trim()
    const content = String(input.content ?? '').trim()
    if (!title || !content) throw new StoreError('规则标题和内容不能为空')
    const data = await readRulesData(ws)
    const id = newId('rule', 8)
    const now = nowIso()
    const item = {
      id, title, content, trigger: normalizeTrigger(input.trigger), keywords: normalizeKeywords(input.keywords),
      enabled: input.enabled !== undefined ? Boolean(input.enabled) : true,
      revision: 1, createdBy: actor, updatedBy: actor, createdAt: now, updatedAt: now,
    }
    data.items.push(item)
    data.revisions.push({ id: newId('rev', 10), ruleId: id, version: 1, title, content, trigger: item.trigger, keywords: item.keywords, action: 'create', changedBy: actor, createdAt: now })
    await writeJsonAtomic(rulesFile(ws), data)
    return item
  })
}

export async function updateRule(ws, id, patch = {}, actor = 'user') {
  return withLock(`${ws}:config:rules`, async () => {
    const data = await readRulesData(ws)
    const item = data.items.find(r => r.id === id)
    if (!item) throw new StoreError(`规则不存在：${id}`, 'NOT_FOUND')
    const before = { ...item }
    if (patch.title !== undefined) item.title = String(patch.title ?? '').trim()
    if (patch.content !== undefined) item.content = String(patch.content ?? '').trim()
    if (patch.trigger !== undefined) item.trigger = normalizeTrigger(patch.trigger)
    if (patch.keywords !== undefined) item.keywords = normalizeKeywords(patch.keywords)
    if (patch.enabled !== undefined) item.enabled = Boolean(patch.enabled)
    if (!item.title || !item.content) throw new StoreError('规则标题和内容不能为空')
    const now = nowIso()
    const changed = ['title', 'content', 'trigger', 'keywords', 'enabled'].some(k => JSON.stringify(before[k]) !== JSON.stringify(item[k]))
    if (changed) {
      item.revision = Number(item.revision || 1) + 1
      item.updatedBy = actor
      item.updatedAt = now
      data.revisions.push({ id: newId('rev', 10), ruleId: id, version: item.revision, title: item.title, content: item.content, trigger: item.trigger, keywords: item.keywords, action: 'update', changedBy: actor, createdAt: now })
    }
    await writeJsonAtomic(rulesFile(ws), data)
    return item
  })
}

export async function deleteRule(ws, id, actor = 'user') {
  return withLock(`${ws}:config:rules`, async () => {
    const data = await readRulesData(ws)
    const idx = data.items.findIndex(r => r.id === id)
    if (idx < 0) throw new StoreError(`规则不存在：${id}`, 'NOT_FOUND')
    const [removed] = data.items.splice(idx, 1)
    data.revisions.push({
      id: newId('rev', 10), ruleId: id, version: Number(removed.revision || 1), title: removed.title, content: removed.content,
      trigger: removed.trigger, keywords: removed.keywords || [], action: 'delete', changedBy: actor, createdAt: nowIso(),
    })
    await writeJsonAtomic(rulesFile(ws), data)
    return { deleted: true, id }
  })
}

// ---------------- 项目菜单 ----------------
const DEFAULT_MENU_API_PATH = '/prod-api/system/menu/list'

export async function readMenus(ws) {
  const data = await readJson(menusFile(ws), null)
  const fallbackSync = {
    status: 'idle', stage: '', message: '', startedAt: null, syncedAt: null, sourceAccount: '',
    menuCount: 0, matchedRule: 0, matchedAi: 0, unmatched: 0, totalSteps: 0, boundSteps: 0,
  }
  if (!data || typeof data !== 'object') return { version: 1, apiPath: DEFAULT_MENU_API_PATH, sync: fallbackSync, appliedLog: [], items: [] }
  return {
    version: 1,
    apiPath: String(data.apiPath || DEFAULT_MENU_API_PATH),
    sync: { ...fallbackSync, ...(data.sync || {}) },
    appliedLog: Array.isArray(data.appliedLog) ? data.appliedLog : [],
    items: Array.isArray(data.items) ? data.items : [],
  }
}

export async function writeMenus(ws, data) {
  await writeJsonAtomic(menusFile(ws), data)
  return data
}

export async function updateMenusSync(ws, patch) {
  return withLock(`${ws}:config:menus`, async () => {
    const data = await readMenus(ws)
    data.sync = { ...data.sync, ...patch }
    await writeMenus(ws, data)
    return data
  })
}

export function normalizeRoutePath(value) {
  let p = String(value ?? '').trim()
  if (!p) return ''
  if (/^https?:\/\//i.test(p)) return p
  if (p.startsWith('#/')) p = p.slice(1)
  else if (p.startsWith('#')) p = p.slice(1)
  if (!p.startsWith('/')) p = `/${p}`
  p = p.replace(/\/{2,}/g, '/')
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p
}

export async function computeMenuStats(ws, items) {
  const metas = await listBizlines(ws)
  const menuRoutes = new Set((items || []).map(p => normalizeRoutePath(p.routePath || p.route_path)).filter(Boolean))
  let totalSteps = 0
  let boundSteps = 0
  let staleCount = 0
  const staleSteps = []
  for (const meta of metas) {
    let version
    try { version = await readVersion(ws, meta.id, meta.activeVersion) } catch { continue }
    for (const step of version.steps || []) {
      totalSteps += 1
      const rawPath = String(step.page_path || step.data_meta?.page_path || '').trim()
      if (!rawPath) continue
      boundSteps += 1
      if (/^https?:\/\//i.test(rawPath)) continue
      const route = normalizeRoutePath(rawPath.split('?')[0])
      if (route && !menuRoutes.has(route)) {
        staleCount += 1
        if (staleSteps.length < 50) {
          staleSteps.push({
            stepId: step.id, title: step.title || '', lineCode: meta.code || '', lineName: meta.name || '', pagePath: rawPath,
            bizlineId: meta.id,
          })
        }
      }
    }
  }
  return { totalSteps, boundSteps, unboundSteps: totalSteps - boundSteps, staleCount, staleSteps }
}

export async function listMenus(ws, options = {}) {
  const data = await readMenus(ws)
  const keyword = String(options.keyword || '').trim().toLowerCase()
  let items = data.items
  if (keyword) {
    items = items.filter(m => [m.name, m.menuChain, m.routePath, m.component].some(v => String(v || '').toLowerCase().includes(keyword)))
  }
  const page = Math.max(1, Number(options.page ?? 1) || 1)
  const pageSize = Math.min(200, Math.max(1, Number(options.pageSize ?? 50) || 50))
  const total = items.length
  const paged = items.slice((page - 1) * pageSize, page * pageSize)
  const summary = await computeMenuStats(ws, data.items)
  return { apiPath: data.apiPath, sync: data.sync, appliedLog: data.appliedLog || [], items: paged, total, page, pageSize, summary }
}

// ---------------- URL、素材匹配、规则匹配 ----------------
export function buildPageUrl(baseUrl, pagePath) {
  const p = String(pagePath ?? '').trim()
  if (!p) return ''
  if (/^https?:\/\//i.test(p)) return p
  const base = String(baseUrl ?? '').trim().replace(/\/+$/, '')
  if (!base) return p
  if (p.startsWith('#/')) return `${base}/${p}`
  if (p.startsWith('/#')) return `${base}${p}`
  if (p.startsWith('/')) {
    if (p.includes('#/')) {
      try { const u = new URL(base); return `${u.origin}${p}` } catch { return `${base}${p}` }
    }
    return `${base}/#${p}`
  }
  return `${base}/#/${p}`
}

const UPLOAD_HINT_KEYWORDS = ['上传', '导入', '附件', '素材', '样件', '样张', '样包', '接收单', '封面图', 'bpmn', '.xlsx', '.csv']
const MATERIAL_GENERIC_WORDS = ['上传', '导入', '附件', '素材', '文件', '样件', '样张', '样包', '接收单', '数据', '电子', '信息', '测试', '系统', '业务', '管理', '内容', '格式', '示例', '样例', '使用', '用于', '进行', '支持', '包含', '相关', '需要', '提供', '一个', '目录', '记录', '查看', '查询', '删除', '新增', '修改', '详情', '批量', '页面', '接口']

function stepPromptText(step) {
  return ['title', 'goal', 'menu_name', 'entry_name', 'button_name', 'description', 'expected'].map(k => String(step?.[k] || '')).join(' ')
}

export function stepNeedsMaterialHint(step) {
  const text = stepPromptText(step).toLowerCase()
  return UPLOAD_HINT_KEYWORDS.some(k => text.includes(k))
}

function cnKeyGrams(text, n = 3) {
  const out = new Set()
  for (const seg of String(text || '').match(/[\u4e00-\u9fff]+/g) || []) {
    for (let i = 0; i <= seg.length - n; i++) {
      const tok = seg.slice(i, i + n)
      if (MATERIAL_GENERIC_WORDS.some(g => tok.includes(g))) continue
      out.add(tok)
    }
  }
  return out
}

function asciiWords(text) {
  return new Set((String(text || '').match(/[A-Za-z][A-Za-z0-9]{1,}/g) || []).map(w => w.toLowerCase()))
}

export function materialMatchesStep(step, material) {
  const stepText = stepPromptText(step)
  const matText = `${material?.name || ''} ${material?.usageDesc || ''}`
  for (const w of asciiWords(stepText)) if (asciiWords(matText).has(w)) return true
  const matGrams = cnKeyGrams(matText)
  for (const g of cnKeyGrams(stepText)) if (matGrams.has(g)) return true
  return false
}

export function selectStepMaterials(step, materials) {
  if (!materials?.length) return { items: [], fallback: false }
  const hit = materials.filter(m => materialMatchesStep(step, m))
  if (hit.length) return { items: hit, fallback: false }
  return { items: materials, fallback: true }
}

export function matchedRulesForStep(rules, step) {
  const hay = `${step?.title || ''} ${step?.goal || ''} ${step?.description || ''} ${step?.menu_name || ''} ${step?.entry_name || ''}`
  return (rules || []).filter(rule => {
    if (rule.enabled === false) return false
    if (['always_on', 'always', ''].includes(String(rule.trigger || ''))) return true
    return (rule.keywords || []).some(k => String(k || '').trim() && hay.includes(String(k).trim()))
  })
}

export async function loadRunConfig(ws) {
  const envItems = await listEnvironments(ws)
  const environment = selectActiveEnvironment(envItems)
  const accounts = await activeAccountsWithSecrets(ws)
  const materials = await listMaterials(ws)
  const menus = await readMenus(ws)
  const rulesData = await readRulesData(ws)
  return {
    environment,
    environments: envItems,
    accounts,
    materials,
    menus: menus.items,
    menuSync: menus.sync,
    menuApiPath: menus.apiPath,
    rules: rulesData.items.filter(r => r.enabled !== false),
  }
}

export function buildStepContextBlock({ bizline, step, config, workspaceDir }) {
  const lines = []
  const env = config?.environment
  if (env) {
    lines.push('【被测环境】')
    lines.push(`- 环境：${env.name || env.id}`)
    lines.push(`- 站点地址：${env.baseUrl}`)
  }
  const pagePath = String(step.page_path || step.data_meta?.page_path || '').trim()
  if (pagePath) {
    const pageUrl = buildPageUrl(env?.baseUrl || '', pagePath)
    if (pageUrl) lines.push(`- 本步骤对应页面地址：${pageUrl}（如果当前不在该页面，可直接打开，无需逐级点菜单）`)
  }
  if (bizline) {
    const meta = []
    if (bizline.code) meta.push(`业务线编号：${bizline.code}`)
    if (bizline.criteria) meta.push(`走通判据：${String(bizline.criteria).slice(0, 600)}`)
    if (bizline.dependencies) meta.push(`前置依赖：${String(bizline.dependencies).slice(0, 300)}`)
    if (bizline.cleanup) meta.push(`清理约定：${String(bizline.cleanup).slice(0, 400)}`)
    if (meta.length) { lines.push('【业务线约束】'); for (const m of meta) lines.push(`- ${m}`) }
    const prereqs = Array.isArray(bizline.prerequisites) ? bizline.prerequisites : []
    if (prereqs.length) {
      lines.push('【业务线前置数据】')
      for (const p of prereqs.slice(0, 20)) {
        const where = p.where_to_add || {}
        const loc = [where.menu_name, where.page_path, where.hint].filter(Boolean).join('；')
        lines.push(`- ${p.key}：${p.label || ''}${loc ? `（位置参考：${loc}）` : ''}`)
      }
    }
  }
  if (config?.accounts?.length) {
    lines.push('【可用测试账号（本轮测试用途允许明文）】')
    for (const a of config.accounts) {
      lines.push(`- 角色：${a.roleLabel || '未标注'}；用户名：${a.username}；密码：${a.password || '（未设置）'}${a.note ? `；备注：${String(a.note).slice(0, 200)}` : ''}`)
    }
  }
  const materials = config?.materials || []
  if (materials.length) {
    const boundIds = Array.isArray(step.material_ids) ? step.material_ids : []
    const bound = materials.filter(m => boundIds.includes(m.id))
    if (bound.length) {
      lines.push('【本步骤绑定的上传素材】')
      for (const m of bound) {
        const local = workspaceDir ? materialLocalPath(workspaceDir, m) : m.storedPath
        lines.push(`- id=${m.id}；名称：${m.name}；上传时文件名：${m.uploadFileName || m.fileName}；本地路径：${local}；用途：${String(m.usageDesc || '').slice(0, 200)}`)
      }
    } else if (stepNeedsMaterialHint(step)) {
      const chosen = selectStepMaterials(step, materials)
      lines.push(chosen.fallback
        ? '【本步可能用到的素材（未筛到特别贴合，列出素材库全部素材）】'
        : '【本步可能用到的素材（按步骤关键词筛选）】')
      for (const m of chosen.items.slice(0, 20)) {
        const local = workspaceDir ? materialLocalPath(workspaceDir, m) : m.storedPath
        lines.push(`- id=${m.id}；名称：${m.name}；上传时文件名：${m.uploadFileName || m.fileName}；本地路径：${local}；用途：${String(m.usageDesc || '').slice(0, 200)}`)
      }
    }
  }
  const rules = matchedRulesForStep(config?.rules || [], step)
  if (rules.length) {
    lines.push('【项目规则（必须遵守）】')
    for (const r of rules.slice(0, 10)) lines.push(`- ${r.title}：${String(r.content || '').slice(0, 1200)}`)
  }
  const stage = String(step.stage || 'test')
  if (stage === 'prepare') {
    lines.push('【阶段：数据准备】只创建后续主线所需最小数据，保留自建数据不要清理，名称带 QA_ 前缀并包含本步唯一后缀。')
  } else if (stage === 'check') {
    lines.push('【阶段：前置检查】只做只读核对（搜索/查看/详情），严禁新增、修改、删除数据；缺失前置数据时判失败并说明缺少项。')
  }
  return lines.join('\n')
}

export async function configOverview(ws) {
  const envItems = await listEnvironments(ws)
  const active = selectActiveEnvironment(envItems)
  const accounts = await listAccounts(ws)
  const materials = await listMaterials(ws)
  const menus = await readMenus(ws)
  const stats = await computeMenuStats(ws, menus.items)
  const rules = await readRulesData(ws)
  return {
    environments: { total: envItems.length, active: active ? { id: active.id, name: active.name, baseUrl: active.baseUrl, kind: active.kind } : null },
    accounts: { total: accounts.length, active: accounts.filter(a => a.isActive !== false).length, withoutPassword: accounts.filter(a => a.isActive !== false && !a.hasPassword).length },
    materials: { total: materials.length },
    menus: { syncedAt: menus.sync.syncedAt, menuCount: menus.items.length, staleCount: stats.staleCount, status: menus.sync.status },
    rules: { total: rules.items.length, enabled: rules.items.filter(r => r.enabled !== false).length, revisions: rules.revisions.length },
  }
}

export async function checkRunReadiness(ws) {
  const config = await loadRunConfig(ws)
  const issues = []
  const warnings = []
  if (!config.environment) issues.push('请先在「项目配置 → 被测地址」中配置并启用一个带地址的环境')
  if (!config.accounts.length) warnings.push('未配置启用的测试账号，需要登录的步骤将无账号可用')
  else if (config.accounts.some(a => !a.password)) warnings.push('部分启用账号未设置密码')
  if (!config.materials.length) warnings.push('测试素材库为空，需要上传文件的步骤将无素材可用')
  const menuStats = await computeMenuStats(ws, config.menus)
  if (!config.menus.length) warnings.push('尚未同步项目菜单，页面地址匹配不可用')
  else if (menuStats.staleCount > 0) warnings.push(`有 ${menuStats.staleCount} 个步骤的页面地址不在菜单中（可能已过期）`)
  return { ok: issues.length === 0, issues, warnings, configSummary: { env: config.environment?.name || null, accounts: config.accounts.length, materials: config.materials.length, menuCount: config.menus.length } }
}
