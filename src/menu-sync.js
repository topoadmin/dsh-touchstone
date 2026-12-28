import {
  activeAccountsWithSecrets, listEnvironments, readMenus, selectActiveEnvironment, updateMenusSync, writeMenus,
  normalizeRoutePath, computeMenuStats,
} from './config-store.js'
import { getBizline, listBizlines, readVersion, versionFile, writeJsonAtomic, StoreError } from './store.js'
import {
  buildMenuLoginPrompt, buildMenuMatchPrompt, createRunSession, extractJson, resolveModelSelection, runAgentTurn, runAnalysisPrompt,
} from './analysis.js'

const syncing = new Map()

export function isMenuSyncing(ws) { return syncing.has(ws) }

function joinMenuPath(parent, child) {
  let c = String(child || '').trim()
  if (!c) return parent ? normalizeRoutePath(parent) : '/'
  if (/^https?:\/\//i.test(c)) return c
  if (c.startsWith('#/')) c = c.slice(1)
  if (c.startsWith('/')) return normalizeRoutePath(c)
  const base = parent ? normalizeRoutePath(parent) : '/'
  return normalizeRoutePath(`${base.replace(/\/+$/, '')}/${c}`)
}

function flattenRouters(routers) {
  const out = []
  const walk = (nodes, parentPath, parentTitles) => {
    if (!Array.isArray(nodes)) return
    for (const node of nodes) {
      if (!node || typeof node !== 'object') continue
      const meta = node.meta && typeof node.meta === 'object' ? node.meta : {}
      const title = String(meta.title || node.title || node.name || '').trim()
      const rawPath = String(node.path || '').trim()
      const comp = String(node.component || '').trim()
      const hidden = Boolean(node.hidden)
      const fullPath = joinMenuPath(parentPath, rawPath)
      const children = Array.isArray(node.children) ? node.children : []
      const titles = [...parentTitles, ...(title ? [title] : [])]
      const compL = comp.toLowerCase()
      const isContainer = !comp || ['layout', 'parentview', 'innerlink'].includes(compL)
      const isExternal = /^https?:\/\//i.test(rawPath) || compL === 'innerlink'
      if (!isContainer && !isExternal && title && fullPath) {
        const route = normalizeRoutePath(fullPath)
        if (route && !/^https?:\/\//i.test(route)) {
          out.push({ name: title.slice(0, 200), routePath: route.slice(0, 500), component: comp.slice(0, 300), menuChain: titles.join(' / ').slice(0, 500), isHidden: hidden })
        }
      }
      if (children.length) walk(children, fullPath, titles)
    }
  }
  walk(routers, '', [])
  return dedupSort(out)
}

function flattenMenuList(items) {
  if (!Array.isArray(items)) return []
  const nodes = new Map()
  const ordered = []
  items.forEach((item, idx) => {
    if (!item || typeof item !== 'object') return
    if (String(item.menuType || '').trim().toUpperCase() === 'F') return
    const key = item.menuId !== undefined && item.menuId !== null && item.menuId !== '' ? String(item.menuId) : `__idx_${idx}`
    nodes.set(key, item)
    ordered.push({ key, node: item })
  })
  const children = new Map()
  const roots = []
  for (const entry of ordered) {
    const parent = entry.node.parentId
    const pkey = parent !== undefined && parent !== null && parent !== 0 && parent !== '0' && parent !== '' ? String(parent) : ''
    if (pkey && nodes.has(pkey)) {
      if (!children.has(pkey)) children.set(pkey, [])
      children.get(pkey).push(entry)
    } else roots.push(entry)
  }
  const orderKey = (entry) => {
    const node = entry.node || {}
    return [Number(node.orderNum || 0) || 0, Number(node.menuId || 0) || 0]
  }
  const out = []
  const walk = (entries, parentPath, parentTitles) => {
    for (const entry of [...entries].sort((a, b) => { const [oa, ia] = orderKey(a); const [ob, ib] = orderKey(b); return (oa - ob) || (ia - ib) })) {
      const node = entry.node
      const title = String(node.menuName || node.name || '').trim()
      const rawPath = String(node.path || '').trim()
      const comp = String(node.component || '').trim()
      const mtype = String(node.menuType || '').trim().toUpperCase()
      const visible = String(node.visible !== undefined && node.visible !== null ? node.visible : '0').trim()
      const hidden = visible === '1' || Boolean(node.hidden)
      const fullPath = joinMenuPath(parentPath, rawPath)
      const titles = [...parentTitles, ...(title ? [title] : [])]
      const compL = comp.toLowerCase()
      const isContainer = mtype === 'M' || !comp || ['layout', 'parentview', 'innerlink'].includes(compL)
      const isExternal = /^https?:\/\//i.test(rawPath) || String(node.isFrame || '') === '0'
      if (!isContainer && !isExternal && title && fullPath) {
        const route = normalizeRoutePath(fullPath)
        if (route && !/^https?:\/\//i.test(route)) {
          out.push({ name: title.slice(0, 200), routePath: route.slice(0, 500), component: comp.slice(0, 300), menuChain: titles.join(' / ').slice(0, 500), isHidden: hidden })
        }
      }
      const kids = children.get(entry.key) || []
      if (kids.length) walk(kids, fullPath, titles)
    }
  }
  walk(roots, '', [])
  return dedupSort(out)
}

function dedupSort(items) {
  const seen = new Set()
  const dedup = []
  for (const item of items) {
    const key = `${item.routePath}||${item.name}`
    if (seen.has(key)) continue
    seen.add(key)
    dedup.push({ ...item, sortOrder: dedup.length })
  }
  return dedup
}

export function parseMenuPayload(payload) {
  let items = payload
  if (!Array.isArray(items) && items && typeof items === 'object') {
    const code = items.code
    if (code !== undefined && code !== null && !['200', '0'].includes(String(code))) {
      throw new Error(`菜单接口返回失败：${items.msg || items.message || code}`)
    }
    const data = items.data
    if (Array.isArray(data)) items = data
    else if (data && typeof data === 'object') {
      items = ['routers', 'menus', 'items', 'data'].map(k => data[k]).find(Array.isArray) || []
    } else items = []
  }
  if (!Array.isArray(items)) return []
  const isFlat = items.some(x => x && typeof x === 'object' && ('menuId' in x || 'menuType' in x || 'menuName' in x))
  return isFlat ? flattenMenuList(items) : flattenRouters(items)
}

export function routeFromEntry(entry, baseUrl) {
  let e = String(entry || '').trim()
  if (!e) return { route: '', query: '' }
  if (/^https?:\/\//i.test(e)) {
    const base = String(baseUrl || '').replace(/\/+$/, '')
    if (base && e.startsWith(base)) e = e.slice(base.length)
    else {
      try { const u = new URL(e); e = u.pathname + (u.search ? u.search : '') } catch { /* ignore */ }
    }
  }
  if (e.startsWith('#')) e = e.slice(1)
  let query = ''
  const q = e.indexOf('?')
  if (q >= 0) { query = e.slice(q + 1); e = e.slice(0, q) }
  if (!e.startsWith('/')) return { route: '', query: '' }
  if (!/^\/[A-Za-z0-9_\-/{}.]*$/.test(e)) return { route: '', query: '' }
  return { route: normalizeRoutePath(e), query }
}

async function collectStepRows(ws) {
  const rows = []
  const metas = await listBizlines(ws)
  for (const meta of metas) {
    let version
    try { version = await readVersion(ws, meta.id, meta.activeVersion) } catch { continue }
    for (const step of version.steps || []) rows.push({ meta, version, step })
  }
  return rows
}

function stepPagePath(step) {
  return String(step.page_path || step.data_meta?.page_path || '').trim()
}

async function fetchMenuPayload(env, apiPath, auth) {
  let url
  if (/^https?:\/\//i.test(apiPath)) url = apiPath
  else {
    try { url = new URL(apiPath.startsWith('/') ? apiPath : `/${apiPath}`, env.baseUrl).href } catch { throw new Error(`菜单接口路径无效：${apiPath}`) }
  }
  const headers = { Accept: 'application/json' }
  if (auth.token) headers.Authorization = `Bearer ${auth.token}`
  if (auth.cookieHeader) headers.Cookie = auth.cookieHeader
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 30000)
  try {
    const res = await fetch(url, { headers, signal: controller.signal })
    const text = await res.text()
    if (!res.ok) throw new Error(`菜单接口 HTTP ${res.status}：${text.slice(0, 200)}`)
    let payload
    try { payload = JSON.parse(text) } catch { throw new Error(`菜单接口返回非 JSON：${text.slice(0, 200)}`) }
    return parseMenuPayload(payload)
  } finally {
    clearTimeout(timer)
  }
}

async function loginAndGetAuth(ctx, ws, modelSelection, { env, account, apiPath }) {
  const handle = await createRunSession(ctx, ws, modelSelection)
  try {
    const prompt = buildMenuLoginPrompt({ env, account, apiPath, workspaceDir: ws })
    const { reply } = await runAgentTurn(ctx, handle.agent, prompt)
    const parsed = extractJson(reply)
    if (!parsed || typeof parsed !== 'object') throw new Error(`dsh 登录会话未返回可解析 JSON：${String(reply || '').slice(0, 300)}`)
    const token = String(parsed.token || parsed.accessToken || parsed.access_token || '').trim()
    const cookieHeader = String(parsed.cookieHeader || parsed.cookie || parsed.cookies || '').trim()
    if (!token && !cookieHeader) throw new Error('dsh 登录会话未返回 token 或 Cookies')
    return { token, cookieHeader }
  } finally {
    try { await handle.dispose() } catch { /* ignore */ }
  }
}

async function runAiMatching(ctx, ws, modelSelection, pages, rows) {
  const menuRoutes = new Set(pages.map(p => p.routePath))
  const catalog = pages.map(p => `- ${p.menuChain || p.name || ''} => ${p.routePath}`).join('\n')
  const chunks = []
  for (let i = 0; i < rows.length; i += 20) chunks.push(rows.slice(i, i + 20))
  const matches = []
  let failed = 0
  for (const chunk of chunks) {
    const allowed = new Map()
    const steps = chunk.map(({ meta, step }) => {
      const key = `${meta.id}|${step.id}`
      allowed.set(key, { meta, step })
      return {
        id: key, lineCode: meta.code || '', lineName: meta.name || '',
        title: String(step.title || '').slice(0, 120),
        menuName: String(step.menu_name || '').slice(0, 100),
        entryName: String(step.entry_name || '').slice(0, 120),
        description: String(step.description || '').slice(0, 400),
      }
    })
    const prompt = buildMenuMatchPrompt({ catalog, steps })
    try {
      const { reply } = await runAnalysisPrompt(ctx, { workspaceDir: ws, prompt, modelSelection })
      const parsed = extractJson(reply)
      let list = parsed
      if (parsed && !Array.isArray(parsed)) list = parsed.matches || parsed.items || parsed.data
      if (!Array.isArray(list)) continue
      for (const item of list) {
        if (!item || typeof item !== 'object') continue
        const id = String(item.step_id ?? item.stepId ?? item.id ?? '').trim()
        const route = normalizeRoutePath(item.route_path ?? item.routePath ?? item.route ?? item.path ?? '')
        const hit = allowed.get(id)
        if (!hit || !route || !menuRoutes.has(route)) continue
        matches.push({ bizlineId: hit.meta.id, stepId: hit.step.id, routePath: route, source: 'ai' })
      }
    } catch { failed += 1 }
  }
  return { matches, failed, note: failed ? `AI 匹配有 ${failed} 批失败，已完成其余批次` : '' }
}

export async function runMenuSync(ctx, ws, options = {}) {
  try {
    await updateMenusSync(ws, {
      status: 'syncing', stage: '登录被测系统并获取 token', message: '', startedAt: new Date().toISOString(), syncedAt: null,
      sourceAccount: '', menuCount: 0, matchedRule: 0, matchedAi: 0, unmatched: 0, totalSteps: 0, boundSteps: 0,
    })
    const envItems = await listEnvironments(ws)
    const env = selectActiveEnvironment(envItems)
    if (!env) throw new Error('请先在「项目配置 → 被测地址」中配置并启用一个带地址的环境')
    const accounts = await activeAccountsWithSecrets(ws)
    const account = options.accountId ? accounts.find(a => a.id === options.accountId) : accounts[0]
    if (!account) throw new Error('请先在「项目配置 → 测试账号本」中配置启用的测试账号')
    if (!account.password) throw new Error(`测试账号「${account.username}」未设置密码，请到配置中心填写`)
    const menus = await readMenus(ws)
    const apiPath = String(options.apiPath || menus.apiPath || '/prod-api/system/menu/list').trim() || '/prod-api/system/menu/list'
    if (!apiPath.startsWith('/') && !/^https?:\/\//i.test(apiPath)) throw new Error('菜单接口路径必须以 / 或 http(s):// 开头')
    const base = new URL(env.baseUrl)
    if (base.protocol === 'http:' || base.protocol === 'https:') base.hash = ''
    const modelSelection = resolveModelSelection(ctx, options.modelSelection)
    if (!modelSelection) throw new Error('未配置可用模型，无法启动 dsh 登录会话进行菜单同步')

    const auth = await loginAndGetAuth(ctx, ws, modelSelection, { env, account, apiPath })
    await updateMenusSync(ws, { stage: '抓取菜单接口', sourceAccount: account.username, apiPath })
    const pages = await fetchMenuPayload(env, apiPath, auth)
    if (!pages.length) throw new Error('菜单接口未返回任何页面菜单')
    const items = pages.map((p, idx) => ({
      id: `menu_${String(idx + 1).padStart(4, '0')}`,
      name: p.name, routePath: p.routePath, component: p.component, menuChain: p.menuChain,
      isHidden: Boolean(p.isHidden), sortOrder: p.sortOrder ?? idx,
    }))
    const latest = await readMenus(ws)
    latest.apiPath = apiPath
    latest.items = items
    await writeMenus(ws, latest)
    await updateMenusSync(ws, { stage: '规则匹配步骤', menuCount: items.length })

    const rows = await collectStepRows(ws)
    const unbound = rows.filter(r => !stepPagePath(r.step))
    const menuRoutes = new Set(items.map(p => p.routePath))
    const ruleMatches = []
    const matchedKeys = new Set()
    for (const { meta, step } of unbound) {
      const { route, query } = routeFromEntry(step.entry_name || '', env.baseUrl)
      if (route && menuRoutes.has(route)) {
        const path = route + (query ? `?${query}` : '')
        ruleMatches.push({ bizlineId: meta.id, stepId: step.id, routePath: path, source: 'rule' })
        matchedKeys.add(`${meta.id}|${step.id}`)
      }
    }
    const remaining = unbound.filter(r => !matchedKeys.has(`${r.meta.id}|${r.step.id}`))
    let aiMatches = []
    let aiNote = ''
    if (remaining.length) {
      await updateMenusSync(ws, { stage: 'AI 匹配步骤', matchedRule: ruleMatches.length })
      const aiResult = await runAiMatching(ctx, ws, modelSelection, items, remaining)
      aiMatches = aiResult.matches
      aiNote = aiResult.note
    }
    const allMatches = [...ruleMatches, ...aiMatches]
    const byLine = new Map()
    for (const m of allMatches) {
      if (!byLine.has(m.bizlineId)) byLine.set(m.bizlineId, [])
      byLine.get(m.bizlineId).push(m)
    }
    const appliedItems = []
    for (const [bizlineId, list] of byLine) {
      const meta = await getBizline(ws, bizlineId)
      const version = await readVersion(ws, bizlineId, meta.activeVersion)
      let changed = false
      const matchMap = new Map(list.map(m => [m.stepId, m]))
      for (const step of version.steps || []) {
        const m = matchMap.get(step.id)
        if (!m || stepPagePath(step)) continue
        step.page_path = m.routePath
        changed = true
        appliedItems.push({ bizlineId, stepId: step.id, routePath: m.routePath, source: m.source })
      }
      if (changed) await writeJsonAtomic(versionFile(ws, bizlineId, version.version), version)
    }
    const stats = await computeMenuStats(ws, items)
    const finished = new Date().toISOString()
    const message = aiNote || `已匹配 ${appliedItems.length} 个步骤页面地址`
    const updated = await updateMenusSync(ws, {
      status: 'done', stage: '完成', message, syncedAt: finished,
      menuCount: items.length, matchedRule: ruleMatches.length, matchedAi: aiMatches.length,
      unmatched: stats.unboundSteps, totalSteps: stats.totalSteps, boundSteps: stats.boundSteps,
    })
    const appliedLog = [...(updated.appliedLog || []), {
      at: finished, envId: env.id, envName: env.name, accountUsername: account.username, apiPath,
      menuCount: items.length, matchedRule: ruleMatches.length, matchedAi: aiMatches.length,
      applied: appliedItems.length, items: appliedItems,
    }].slice(-20)
    updated.appliedLog = appliedLog
    await writeMenus(ws, updated)
    return { ok: true, sync: updated.sync, applied: appliedItems.length, items: appliedItems, summary: stats }
  } catch (error) {
    const message = String(error?.message ?? error)
    await updateMenusSync(ws, { status: 'failed', stage: '失败', message }).catch(() => {})
    return { ok: false, error: message, sync: (await readMenus(ws).catch(() => null))?.sync }
  }
}

export async function startMenuSync(ctx, ws, options = {}) {
  if (syncing.has(ws)) throw new StoreError('菜单同步正在进行中，请稍候', 'RUN_BUSY')
  const updated = await updateMenusSync(ws, {
    status: 'syncing', stage: '准备同步', message: '', startedAt: new Date().toISOString(), syncedAt: null,
    menuCount: 0, matchedRule: 0, matchedAi: 0, unmatched: 0, totalSteps: 0, boundSteps: 0,
  })
  const task = (async () => {
    try { return await runMenuSync(ctx, ws, options) } finally { syncing.delete(ws) }
  })()
  syncing.set(ws, task)
  void task.catch(() => {})
  return { sync: updated.sync }
}
