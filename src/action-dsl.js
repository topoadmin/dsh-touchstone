export const STEP_SUFFIX_PLACEHOLDER = '{{STEP_SUFFIX}}'

const ALLOWED_TOOLS = new Set([
  'goto', 'click', 'fill', 'press', 'select', 'wait', 'wait_for',
  'expect_text', 'expect_api', 'expect_url', 'screenshot',
])

export const ACTION_DSL_HELP = `固定动作清单 DSL（actions 数组，按顺序执行）：
- {"tool":"goto","url":"http://..."} 打开页面
- {"tool":"click","locator":{...}} 点击元素，可选 timeout
- {"tool":"fill","locator":{...},"text":"..."} 填写输入框
- {"tool":"press","key":"Enter","locator":{...}?} 按键
- {"tool":"select","locator":{...},"value":"..."|"label":"..."|"index":0} 下拉选择
- {"tool":"wait_for","locator":{...}|"text":"..."|"url":"...","timeout":5000} 条件等待
- {"tool":"wait","ms":500} 短暂等待（仅用于动画/过渡，禁止大段固定等待）
- {"tool":"expect_text","text":"...","absent":true?,"locator":{...}?,"timeout":5000} 校验页面/区域文本
- {"tool":"expect_api","method":"POST|PUT|DELETE|GET","url":"/prod-api/...","ok":true?,"timeout":10000} 校验接口响应
- {"tool":"expect_url","url":"...","timeout":10000} 校验当前地址
- {"tool":"screenshot","path":"..."} 可选截图留证
locator 支持：{"role":"button","name":"新增"}、{"label":"岗位名称"}、{"placeholder":"搜索岗位名称"}、{"text":"..."}、{"css":"..."}、{"row":"行文本","button":"修改"}（表格行内按钮）。
文本中可使用变量 {{STEP_SUFFIX}}（每轮自动替换为唯一后缀，用于 QA_ 测试数据命名）。`

function isObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value)
}

function validateLocator(locator, index) {
  if (typeof locator === 'string' && locator.trim()) return
  if (!isObject(locator)) throw new Error(`第 ${index} 个动作的 locator 必须是对象或 CSS 字符串`)
  const keys = ['role', 'label', 'placeholder', 'text', 'css', 'selector', 'testId', 'row', 'button', 'name']
  if (!keys.some(key => locator[key] !== undefined && locator[key] !== null && String(locator[key]).trim() !== '')) {
    throw new Error(`第 ${index} 个动作的 locator 缺少定位条件（role/label/placeholder/text/css/row+button）`)
  }
}

export function normalizeActions(input, vars = null) {
  if (!Array.isArray(input)) throw new Error('actions 必须是数组')
  if (input.length === 0) throw new Error('actions 不能为空')
  if (input.length > 150) throw new Error('actions 最多 150 个动作')
  const actions = input.map((raw, idx) => {
    const index = idx + 1
    if (!isObject(raw)) throw new Error(`第 ${index} 个动作必须是对象`)
    const tool = String(raw.tool || '').trim()
    if (!ALLOWED_TOOLS.has(tool)) {
      throw new Error(`第 ${index} 个动作 tool 不支持：${tool || '（空）'}；可用：${[...ALLOWED_TOOLS].join('、')}`)
    }
    const action = { ...raw, tool }
    if (tool === 'goto' && !String(action.url || '').trim()) throw new Error(`第 ${index} 个动作 goto 缺少 url`)
    if (['click', 'fill', 'select'].includes(tool)) validateLocator(action.locator, index)
    if (tool === 'fill' && action.text === undefined) throw new Error(`第 ${index} 个动作 fill 缺少 text`)
    if (tool === 'press' && !String(action.key || '').trim()) throw new Error(`第 ${index} 个动作 press 缺少 key`)
    if (tool === 'select' && action.value === undefined && action.label === undefined && action.index === undefined) {
      throw new Error(`第 ${index} 个动作 select 需要 value/label/index 之一`)
    }
    if (tool === 'wait' && !(Number(action.ms) > 0)) throw new Error(`第 ${index} 个动作 wait 需要正整数 ms`)
    if (tool === 'wait_for' && !action.locator && !action.text && !action.url) {
      throw new Error(`第 ${index} 个动作 wait_for 需要 locator/text/url 之一`)
    }
    if (tool === 'wait_for' && action.locator) validateLocator(action.locator, index)
    if (tool === 'expect_text' && action.text === undefined) throw new Error(`第 ${index} 个动作 expect_text 缺少 text`)
    if (tool === 'expect_text' && action.locator) validateLocator(action.locator, index)
    if (tool === 'expect_api' && !action.method && !action.url && action.ok === undefined && action.status === undefined) {
      throw new Error(`第 ${index} 个动作 expect_api 至少需要 method/url/ok/status 之一`)
    }
    if (tool === 'expect_url' && !String(action.url || '').trim()) throw new Error(`第 ${index} 个动作 expect_url 缺少 url`)
    return vars ? substituteVars(action, vars) : action
  })
  return actions
}

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function substituteVars(value, vars) {
  if (typeof value === 'string') {
    return value.replace(/\{\{\s*([A-Z0-9_]+)\s*\}\}/g, (match, key) => {
      if (key === 'STEP_SUFFIX') return String(vars.STEP_SUFFIX ?? match)
      if (key === 'RUN_ID') return String(vars.RUN_ID ?? match)
      return match
    })
  }
  if (Array.isArray(value)) return value.map(item => substituteVars(item, vars))
  if (isObject(value)) {
    const out = {}
    for (const [key, val] of Object.entries(value)) out[key] = substituteVars(val, vars)
    return out
  }
  return value
}

export function makeStepSuffix() {
  const now = Date.now().toString(36).toUpperCase().slice(-6)
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `${now}${rand}`
}

export function textExcerpt(value, max = 80) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim()
  return text.length > max ? `${text.slice(0, max)}…` : text
}

export { escapeRegExp }
