import { createRequire } from 'node:module'
import { existsSync } from 'node:fs'
import { isAbsolute, join, resolve } from 'node:path'
import { makeStepSuffix, normalizeActions, textExcerpt } from './action-dsl.js'

const sleep = (ms, signal) => new Promise((resolvePromise, reject) => {
  if (signal?.aborted) { reject(new Error('执行已取消')); return }
  const timer = setTimeout(() => {
    signal?.removeEventListener?.('abort', onAbort)
    resolvePromise()
  }, Math.max(0, ms))
  const onAbort = () => {
    clearTimeout(timer)
    reject(new Error('执行已取消'))
  }
  signal?.addEventListener?.('abort', onAbort, { once: true })
})

function loadPlaywright(workspaceDir) {
  const bases = [join(workspaceDir, 'package.json'), join(process.cwd(), 'package.json')]
  for (const mod of ['playwright', 'playwright-core']) {
    for (const base of bases) {
      try { return createRequire(base)(mod) } catch { /* try next */ }
    }
  }
  throw new Error('工作区未安装 playwright（需要 playwright 或 playwright-core）')
}

function chromeExecutableCandidates() {
  const list = []
  if (process.env.CHROME_PATH) list.push(process.env.CHROME_PATH)
  if (process.platform === 'win32') {
    list.push(
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    )
  } else if (process.platform === 'darwin') {
    list.push('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
  } else {
    list.push('/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser')
  }
  return list.filter(path => existsSync(path))
}

async function launchChromium(chromium, options) {
  const headless = options.headless !== false
  const attempts = []
  if (options.executablePath) attempts.push({ headless, executablePath: options.executablePath, timeout: 20000 })
  attempts.push({ headless, timeout: 20000 })
  attempts.push({ headless, channel: options.channel || 'chrome', timeout: 20000 })
  for (const candidate of chromeExecutableCandidates()) attempts.push({ headless, executablePath: candidate, timeout: 20000 })
  let lastError
  for (const args of attempts) {
    try { return await chromium.launch(args) } catch (error) { lastError = error }
  }
  throw new Error(`启动 Chromium 失败：${String(lastError?.message ?? lastError)}`)
}

function resolveStorageState(workspaceDir, options) {
  const raw = options.storageState ?? options.storage_state
  if (!raw) return undefined
  const path = isAbsolute(String(raw)) ? String(raw) : resolve(workspaceDir, String(raw))
  if (!existsSync(path)) throw new Error(`storageState 文件不存在：${path}`)
  return path
}

function matchUrlPattern(pattern, url) {
  if (!pattern) return true
  const text = String(pattern)
  if (text.startsWith('/') && text.lastIndexOf('/') > 0) {
    const end = text.lastIndexOf('/')
    try {
      const flags = text.slice(end + 1) || ''
      return new RegExp(text.slice(1, end), flags).test(url)
    } catch { /* fall through to substring */ }
  }
  return url.includes(text)
}

function describeLocator(locator) {
  if (typeof locator === 'string') return locator
  if (locator.row && locator.button) return `${locator.row} 行内「${locator.button}」`
  if (locator.role) return `${locator.role}「${locator.name ?? ''}」`
  if (locator.label) return `标签「${locator.label}」`
  if (locator.placeholder) return `占位符「${locator.placeholder}」`
  if (locator.text) return `文本「${locator.text}」`
  if (locator.testId) return `testId「${locator.testId}」`
  return String(locator.css || locator.selector || JSON.stringify(locator))
}

function maskValue(locator, text) {
  const hay = JSON.stringify(locator || '').toLowerCase()
  if (hay.includes('密码') || hay.includes('password') || hay.includes('passwd')) return '***'
  return textExcerpt(String(text ?? ''), 60)
}

function resolveLocator(page, locator) {
  if (typeof locator === 'string' && locator.trim()) return page.locator(locator).first()
  if (!locator || typeof locator !== 'object') throw new Error('locator 格式无效')
  const exact = locator.exact === true
  if (locator.row && locator.button) {
    const rows = page.locator('tr, .vxe-body--row, .el-table__row').filter({ hasText: String(locator.row) })
    const row = rows.first()
    const buttonName = String(locator.button)
    return row.getByRole('button', { name: buttonName, exact: true })
      .or(row.getByText(buttonName, { exact: true }))
      .first()
  }
  if (locator.role) {
    const opts = locator.name !== undefined && locator.name !== null && String(locator.name).trim() !== ''
      ? { name: String(locator.name), exact }
      : {}
    return page.getByRole(String(locator.role), opts).first()
  }
  if (locator.label) return page.getByLabel(String(locator.label), { exact }).first()
  if (locator.placeholder) return page.getByPlaceholder(String(locator.placeholder), { exact }).first()
  if (locator.text) return page.getByText(String(locator.text), { exact }).first()
  if (locator.testId) return page.getByTestId(String(locator.testId)).first()
  if (locator.css) return page.locator(String(locator.css)).first()
  if (locator.selector) return page.locator(String(locator.selector)).first()
  throw new Error('locator 缺少可用定位方式')
}

function clampTimeout(value, fallback) {
  const num = Number(value)
  if (!Number.isFinite(num) || num <= 0) return fallback
  return Math.min(Math.max(Math.round(num), 200), 120000)
}

function attachResponseLog(page) {
  const entries = []
  const pending = []
  page.on('response', (response) => {
    const request = response.request()
    const type = request.resourceType()
    if (type !== 'xhr' && type !== 'fetch') return
    const entry = { method: request.method().toUpperCase(), url: response.url(), status: response.status(), ok: response.ok(), bodyText: '', at: Date.now() }
    entries.push(entry)
    pending.push(response.text().then((text) => { entry.bodyText = String(text || '').slice(0, 4000) }).catch(() => {}))
  })
  return { entries, pending }
}

function apiMessageFromBody(bodyText) {
  if (!bodyText) return ''
  try {
    const parsed = JSON.parse(bodyText)
    const msg = parsed?.msg ?? parsed?.message ?? ''
    const code = parsed?.code !== undefined ? ` code=${parsed.code}` : ''
    if (msg) return `${code} ${String(msg).slice(0, 120)}`.trim()
  } catch { /* ignore */ }
  return ''
}

async function expectText(page, action, timeout, signal) {
  const target = String(action.text ?? '')
  const absent = action.absent === true
  const exact = action.exact === true
  const deadline = Date.now() + timeout
  let lastText = ''
  while (true) {
    if (signal?.aborted) throw new Error('执行已取消')
    try {
      if (action.locator) {
        lastText = await resolveLocator(page, action.locator).innerText({ timeout: Math.min(800, Math.max(200, deadline - Date.now())) })
      } else {
        lastText = await page.evaluate(() => document.body?.innerText || '')
      }
    } catch { /* keep polling */ }
    const hay = String(lastText ?? '')
    const matched = exact ? hay.trim() === target.trim() : hay.includes(target)
    if (absent ? !matched : matched) return { ok: true, lastText }
    if (Date.now() >= deadline) {
      const reason = absent ? `文本仍出现「${target}」` : `未找到文本「${target}」`
      throw new Error(`expect_text 超时（${timeout}ms）：${reason}；当前页面文本：${textExcerpt(hay, 160)}`)
    }
    await sleep(150, signal)
  }
}

async function expectApi(page, responseLog, state, action, timeout, signal) {
  const deadline = Date.now() + timeout
  const method = action.method ? String(action.method).toUpperCase() : ''
  const needOk = action.ok === true || action.status === undefined && action.ok !== false
  while (true) {
    if (signal?.aborted) throw new Error('执行已取消')
    await Promise.race([Promise.all(responseLog.pending), sleep(120, signal)])
    for (let i = state.apiCursor; i < responseLog.entries.length; i++) {
      const entry = responseLog.entries[i]
      if (method && entry.method !== method) continue
      if (action.url && !matchUrlPattern(action.url, entry.url)) continue
      if (action.status !== undefined && entry.status !== Number(action.status)) continue
      if (action.ok === true && !entry.ok) continue
      if (action.ok === false && entry.ok) continue
      if (action.bodyIncludes && !entry.bodyText.includes(String(action.bodyIncludes))) continue
      if (!method && action.url && action.ok === undefined && action.status === undefined && !entry.ok) continue
      state.apiCursor = i + 1
      return entry
    }
    if (Date.now() >= deadline) {
      const recent = responseLog.entries.slice(-8).map(e => `${e.method} ${e.status} ${e.url}`).join(' | ')
      throw new Error(`expect_api 超时（${timeout}ms）：未匹配接口 ${method || '*'} ${action.url || ''}；最近请求：${recent || '（无）'}`)
    }
    await sleep(150, signal)
  }
}

export async function runActionScript({ workspaceDir, actions, options = {}, signal, runId = '' }) {
  const vars = { STEP_SUFFIX: options.stepSuffix || makeStepSuffix(), RUN_ID: runId }
  const normalized = normalizeActions(actions, vars)
  const timeoutMs = clampTimeout(options.timeoutMs, 300000)
  const startedMs = Date.now()
  const evidence = []
  const observations = []
  const pw = loadPlaywright(workspaceDir)
  const storageState = resolveStorageState(workspaceDir, options)
  const browser = await launchChromium(pw.chromium, options)
  let context
  try {
    context = await browser.newContext({
      headless: options.headless !== false,
      viewport: options.viewport || { width: 1440, height: 900 },
      ignoreHTTPSErrors: true,
      locale: 'zh-CN',
      ...(options.baseURL ? { baseURL: options.baseURL } : {}),
      ...(storageState ? { storageState } : {}),
    })
    const page = await context.newPage()
    page.setDefaultTimeout(clampTimeout(options.actionTimeoutMs, 5000))
    const responseLog = attachResponseLog(page)
    const state = { apiCursor: 0 }
    let checks = 0
    let actionCount = 0

    const checkAbort = () => {
      if (signal?.aborted) throw new Error('执行已取消')
      if (Date.now() - startedMs > timeoutMs) throw new Error(`动作脚本执行超时（${timeoutMs}ms）`)
    }

    for (let i = 0; i < normalized.length; i++) {
      checkAbort()
      const action = normalized[i]
      const index = i + 1
      const tool = action.tool
      try {
        if (tool === 'goto') {
          const timeout = clampTimeout(action.timeout, 30000)
          await page.goto(String(action.url), { waitUntil: action.waitUntil || 'domcontentloaded', timeout })
          evidence.push(`打开页面：${action.url}`)
        } else if (tool === 'click') {
          const timeout = clampTimeout(action.timeout, 5000)
          const locator = resolveLocator(page, action.locator)
          await locator.click({ timeout, button: action.button, clickCount: action.clickCount })
          evidence.push(`点击：${describeLocator(action.locator)}`)
        } else if (tool === 'fill') {
          const timeout = clampTimeout(action.timeout, 5000)
          const locator = resolveLocator(page, action.locator)
          await locator.fill(String(action.text), { timeout })
          evidence.push(`填写：${describeLocator(action.locator)} = ${maskValue(action.locator, action.text)}`)
        } else if (tool === 'press') {
          const timeout = clampTimeout(action.timeout, 5000)
          if (action.locator) await resolveLocator(page, action.locator).press(String(action.key), { timeout })
          else await page.keyboard.press(String(action.key))
          evidence.push(`按键：${action.key}`)
        } else if (tool === 'select') {
          const timeout = clampTimeout(action.timeout, 5000)
          const locator = resolveLocator(page, action.locator)
          const option = action.value !== undefined ? { value: action.value } : action.label !== undefined ? { label: action.label } : { index: Number(action.index) }
          await locator.selectOption(option, { timeout })
          evidence.push(`选择：${describeLocator(action.locator)} = ${JSON.stringify(option)}`)
        } else if (tool === 'wait') {
          const ms = Math.min(Number(action.ms), 10000)
          await sleep(ms, signal)
          evidence.push(`等待：${ms}ms`)
        } else if (tool === 'wait_for') {
          const timeout = clampTimeout(action.timeout, 5000)
          if (action.locator) {
            await resolveLocator(page, action.locator).waitFor({ state: action.state || 'visible', timeout })
            evidence.push(`等待出现：${describeLocator(action.locator)}`)
          } else if (action.text) {
            await page.getByText(String(action.text)).first().waitFor({ state: 'visible', timeout })
            evidence.push(`等待文本：${action.text}`)
          } else if (action.url) {
            const deadline = Date.now() + timeout
            while (!matchUrlPattern(action.url, page.url())) {
              if (Date.now() >= deadline) throw new Error(`wait_for url 超时（${timeout}ms），当前 ${page.url()}`)
              await sleep(150, signal)
            }
            evidence.push(`等待地址：${action.url}`)
          }
        } else if (tool === 'expect_text') {
          const timeout = clampTimeout(action.timeout, 5000)
          await expectText(page, action, timeout, signal)
          checks++
          evidence.push(`校验：expect_text 通过（${action.absent ? '不含' : '含'}「${textExcerpt(action.text, 80)}」）`)
        } else if (tool === 'expect_api') {
          const timeout = clampTimeout(action.timeout, 10000)
          const entry = await expectApi(page, responseLog, state, action, timeout, signal)
          checks++
          const bodyMessage = apiMessageFromBody(entry.bodyText)
          const line = `校验：expect_api 通过（${entry.method} ${entry.url} code=${entry.status}${bodyMessage ? ` ${bodyMessage}` : ''}）`
          evidence.push(line)
          observations.push({ tool: 'expect_api', method: entry.method, url: entry.url, status: entry.status, ok: entry.ok, message: bodyMessage, bodyText: entry.bodyText.slice(0, 1000) })
        } else if (tool === 'expect_url') {
          const timeout = clampTimeout(action.timeout, 10000)
          const deadline = Date.now() + timeout
          while (!matchUrlPattern(action.url, page.url())) {
            if (Date.now() >= deadline) throw new Error(`expect_url 超时（${timeout}ms）：当前 ${page.url()}，期望 ${action.url}`)
            await sleep(150, signal)
          }
          checks++
          evidence.push(`校验：expect_url 通过（含「${textExcerpt(action.url, 80)}」）`)
        } else if (tool === 'screenshot') {
          const rawPath = String(action.path || `tests/reports/screenshots/action-step-${Date.now()}.png`)
          const filePath = isAbsolute(rawPath) ? rawPath : resolve(workspaceDir, rawPath)
          await page.screenshot({ path: filePath, fullPage: action.fullPage === true })
          evidence.push(`截图：${filePath}`)
        }
        actionCount++
      } catch (error) {
        const target = action.locator || action.text || action.url || ''
        const failed = new Error(`动作 #${index}（${tool}${target ? `，${describeLocator(action.locator || action.text || action.url || '')}` : ''}）失败：${String(error?.message ?? error)}`)
        failed.actionIndex = index
        failed.action = action
        failed.evidence = evidence
        throw failed
      }
    }

    const summary = `动作脚本一次执行通过：${actionCount} 个动作（${checks} 个校验）`
    return {
      ok: true,
      summary,
      evidence: evidence.slice(-200),
      observations: observations.slice(-30),
      actionCount,
      checkCount: checks,
      durationMs: Date.now() - startedMs,
      finalUrl: page.url(),
      variables: { STEP_SUFFIX: vars.STEP_SUFFIX },
    }
  } finally {
    try { await context?.close() } catch { /* ignore */ }
    try { await browser.close() } catch { /* ignore */ }
  }
}
