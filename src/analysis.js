import { randomUUID } from 'node:crypto'

export function resolveModelSelection(ctx, preferred) {
  for (const candidate of [preferred, ctx?.get?.('agentDefaultModel')?.currentSelection?.()]) {
    if (candidate && typeof candidate.provider === 'string' && typeof candidate.model === 'string'
      && candidate.provider && candidate.model) {
      const selection = { provider: candidate.provider, model: candidate.model }
      if (typeof candidate.reasoningEffort === 'string' && candidate.reasoningEffort) {
        selection.reasoningEffort = candidate.reasoningEffort
      }
      return selection
    }
  }
  return undefined
}

export function makeUserMessage(text) {
  return {
    id: `ts-${randomUUID()}`,
    role: 'user',
    content: [{ type: 'text', text }],
    source: { kind: 'user' },
  }
}

export function abortError(message = '操作已取消') {
  const error = new Error(message)
  error.name = 'AbortError'
  return error
}

export function applyFullAccessPermission(ctx, session) {
  const permissionPresets = ctx.get('permissionPresets')
  if (permissionPresets?.set && permissionPresets.names?.includes('danger-full-access')) {
    permissionPresets.set(session, 'danger-full-access')
    return
  }
  session.append('permission/preset', { preset: 'danger-full-access' })
  session.append('sandbox/mode', { mode: 'danger-full-access' })
  session.append('approval/policy', { policy: 'never' })
}

function sameDirectory(left, right) {
  const normalize = (value) => String(value ?? '').replace(/\//g, '\\').replace(/\\+$/, '').toLowerCase()
  const a = normalize(left)
  return a !== '' && a === normalize(right)
}

export async function attachRunSessionToWorkspace(ctx, workspaceDir, sessionId) {
  try {
    const registry = ctx.get('workspaceRegistry')
    if (!registry?.list) return
    for (const workspace of registry.list()) {
      const dir = registry.environments?.mainDirectory?.(workspace.defaultEnvironmentId)
      if (sameDirectory(dir, workspaceDir) && typeof workspace.attachSession === 'function') {
        await workspace.attachSession(sessionId)
        return
      }
    }
  } catch { /* ignore: workspace association is best-effort */ }
}

export async function createRunSession(ctx, workspaceDir, modelSelection) {
  const agents = ctx.get('agents')
  if (!agents) throw new Error('dsh agents 服务不可用')
  if (!modelSelection) throw new Error('未配置可用模型：请先在 dsh 中选择默认模型')
  const handle = await agents.create({
    meta: { cwd: workspaceDir },
    agentOptions: modelSelection,
  })
  try {
    applyFullAccessPermission(ctx, handle.agent.session)
    await attachRunSessionToWorkspace(ctx, workspaceDir, handle.agent.id)
  } catch (error) {
    try { await handle.dispose() } catch { /* ignore */ }
    throw error
  }
  return handle
}

export async function runAgentTurn(ctx, agent, prompt, signal) {
  const texts = []
  const toolCalls = []
  let turnError = null
  const off = ctx.on('session/event', (session, event) => {
    if (session !== agent.session) return
    if (event.type === 'assistant/message') {
      for (const item of event.data.message?.content ?? []) {
        if (item && item.type === 'text') texts.push(item.text)
      }
    } else if (event.type === 'tool/call') {
      toolCalls.push(event.data?.name)
    } else if (event.type === 'turn/end' && event.data?.reason?.kind === 'error') {
      turnError = event.data.reason.error ?? {}
    }
  })
  const onAbort = () => {
    try { agent.cancel({ kind: 'user' }) } catch { /* ignore */ }
  }
  if (signal) {
    if (signal.aborted) { off(); throw abortError() }
    signal.addEventListener('abort', onAbort, { once: true })
  }
  try {
    agent.followup(makeUserMessage(prompt))
    await agent.whenIdle()
    if (signal?.aborted) throw abortError()
    if (turnError) {
      const tags = [turnError.code, turnError.status ? `HTTP ${turnError.status}` : ''].filter(Boolean).join(' ')
      const detail = String(turnError.message || '未知模型错误')
      const error = new Error(`模型调用失败${tags ? `（${tags}）` : ''}：${detail}`)
      error.code = turnError.code || 'MODEL_ERROR'
      throw error
    }
    return { reply: texts.join('\n').trim(), toolCalls }
  } finally {
    off()
    if (signal) signal.removeEventListener('abort', onAbort)
  }
}

export async function runAnalysisPrompt(ctx, options) {
  const { workspaceDir, prompt, modelSelection, signal } = options
  const handle = await createRunSession(ctx, workspaceDir, modelSelection)
  try {
    const result = await runAgentTurn(ctx, handle.agent, prompt, signal)
    return result
  } finally {
    try { await handle.dispose() } catch { /* ignore */ }
  }
}

/** Extract the first balanced JSON object from model text (also handles fenced code blocks). */
export function extractJson(text) {
  if (typeof text !== 'string') return undefined
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i)
  const candidates = [fenced?.[1], text]
  for (const candidate of candidates) {
    if (!candidate) continue
    const trimmed = candidate.trim()
    try { return JSON.parse(trimmed) } catch { /* scan below */ }
    let start = candidate.indexOf('{')
    while (start !== -1) {
      let depth = 0
      let inString = false
      let escape = false
      for (let i = start; i < candidate.length; i++) {
        const ch = candidate[i]
        if (inString) {
          if (escape) escape = false
          else if (ch === '\\') escape = true
          else if (ch === '"') inString = false
          continue
        }
        if (ch === '"') { inString = true; continue }
        if (ch === '{') depth++
        else if (ch === '}') {
          depth--
          if (depth === 0) {
            try { return JSON.parse(candidate.slice(start, i + 1)) } catch { break }
          }
        }
      }
      start = candidate.indexOf('{', start + 1)
    }
  }
  return undefined
}

export function parseStepResult(reply) {
  const parsed = extractJson(reply)
  if (parsed && typeof parsed.passed === 'boolean') {
    return {
      passed: parsed.passed,
      summary: typeof parsed.summary === 'string' ? parsed.summary : '',
      details: typeof parsed.details === 'string' ? parsed.details : '',
    }
  }
  return {
    passed: false,
    summary: '无法解析步骤执行结论',
    details: reply ? `模型返回内容不是预期的结论 JSON：\n${reply.slice(0, 2000)}` : '模型未返回内容',
    parseError: true,
  }
}

export function buildStepPrompt({ bizline, step, version, workspaceDir, contextBlock = '' }) {
  return `任务类型：step_execution
你是试金石（Touchstone）的步骤执行助手。请在当前工作目录完成下面的测试步骤，并给出判定结论。

业务线：${bizline.name}（${bizline.domain || '未分组'}，版本 v${version}）
步骤：${step.title}
目标：${step.goal || '（未填写）'}
执行通道要求：${step.exec?.kind === 'terminal' ? '终端脚本' : '由你使用可用工具按目标与验收标准完成'}
操作说明：${step.description || '（无）'}
验收标准：${step.expected || '（无明确验收标准，请以目标是否达成判断）'}
${step.menu_name || step.entry_name || step.button_name ? `入口线索：菜单=${step.menu_name || '-'} 入口=${step.entry_name || '-'} 按钮=${step.button_name || '-'}\n` : ''}${step.exec?.command ? `参考命令：${step.exec.command}\n` : ''}工作目录：${workspaceDir}
${contextBlock ? `${contextBlock}\n` : ''}
执行策略（必须遵循）：
- 优先复用现有能力：开始操作前先检查仓库中已有的测试/登录框架与用例（如 tests/framework、playwright 配置、auto-login、已保存的 storageState 等）；优先复用其登录方式、登录态、浏览器辅助与页面选择器，不要用桌面截图/OCR 重新探索登录，不要重复造轮子。登录优先按项目已有 seed/auto-login 脚本所需的环境变量配置（如 TEST_BASE_URL、TEST_API_BASE）复用。页面操作与断言优先使用 Playwright/DOM 操作与接口回读；CUA 桌面窗口、辅助功能树、截图仅作为兜底。
- 禁止滥用 CUA：禁止遍历 cua.listApps() 后对每个应用调用 cua.getApp()；只允许对明确的目标应用（如测试浏览器）调用一次 getApp。
- 禁止自建验证码查看窗口：不要为了查看验证码或图片新启动带独立 --user-data-dir 的浏览器窗口；验证码优先走项目现有的 auto-login/captcha 握手流程，或对已授权的目标浏览器窗口使用 CUA 截图交给模型查看；不要在 cua_run_code 中直接 inspect Playwright 截图 Buffer，不要在本地安装 OCR 库，也不要尝试字符分割或 ASCII 图像识别。
- 事件驱动等待：禁止使用固定等待（waitForTimeout、setTimeout、sleep 等）；必须使用 waitForResponse、waitForSelector、waitForURL、expect.poll 等条件等待。
- 短超时探测：操作元素前先通过 DOM/接口/源码确认选择器；探测性等待与点击显式设置较短超时（如 3000~5000ms），失败快速回退定位，不要使用默认 30 秒超时空等。
- 减少截图与上下文噪声：默认不截图，仅在视觉、弹窗或布局等无法通过 DOM/接口确认时少量截图，避免重复整屏截图；不要整页输出 AX 树或大段无关 DOM/文本，只输出与验证相关的字段。
- 动作脚本优先：浏览器步骤优先调用 touchstone_run_actions 提交固定动作清单（goto/click/fill/press/select/wait_for/expect_text/expect_api/expect_url 等，支持 {{STEP_SUFFIX}} 变量），由插件执行器统一执行，通过后会自动按业务线/版本/步骤缓存并在下次运行回放；只有 DSL 无法表达的特殊交互才使用 cua_run_code。调用前先只读确认页面地址、选择器和接口，尽量一次脚本完成主流程；失败时根据返回的失败动作与证据修正后重试。
- 合并操作与往返：尽量在一次工具调用内完成“操作 → 条件等待 → 回读校验 → 记录证据”，但单次调用控制在 2~4 个相邻动作或一个小流程，避免一次性生成几百行大脚本导致长时间生成与调试；写接口超时或异常后先回读确认是否已落库，再决定是否重试，避免重复创建测试数据；同一运行内复用已建立的登录态与浏览器上下文，不要每步重新登录。

要求：
1. 只能通过真实操作与观察判断结果，不要猜测，不要修改 ${'.dsh-touchstone'} 目录下的业务线数据。
2. 不要弱化验收标准；如果因环境或产品缺陷确实无法通过，应判定失败并说明原因。
3. 最终只输出一个 JSON 对象，不要附加其他文字，格式如下：
{"passed": true 或 false, "summary": "一句话结论", "details": "关键证据或失败原因"}
`
}

export function buildHealPrompt({ bizline, version, failedStep, stepResult, workspaceDir, environment = null }) {
  return `任务类型：self_heal
你是试金石（Touchstone）的失败分析助手。某条业务线的步骤在测试运行中失败，请判断原因，并仅在被测系统行为正常、失败属于步骤定义过时或不准确时给出最小修改建议。

业务线：${bizline.name}（${bizline.domain || '未分组'}），当前生效版本 v${version}
失败步骤 ID：${failedStep.id}
失败步骤定义（JSON）：
${JSON.stringify(failedStep, null, 2)}

完整步骤列表（JSON）：
${JSON.stringify(version.steps, null, 2)}

执行结果：
- 状态：${stepResult.status}
- 退出码：${stepResult.exitCode ?? '无'}
- 输出/错误摘要：
${String(stepResult.output ?? stepResult.error ?? '').slice(0, 4000)}

工作目录：${workspaceDir}
${environment ? `被测环境：${environment.name || ''}（${environment.baseUrl || ''}）\n` : ''}
判定规则：
- 若被测系统行为符合需求，只是步骤描述/操作方式/验收标准过时或不够准确 → verdict = "step_outdated"，在 changes 中给出最小字段修改（可修改 title/goal/description/expected/exec，不要修改无关步骤，不要清空或弱化 expected）。
- 若被测系统确实存在缺陷 → verdict = "product_bug"，不要给出 steps 修改。
- 若环境/网络/配置问题 → verdict = "environment_issue"。
- 无法判断 → verdict = "unknown"。

最终只输出一个 JSON 对象，不要附加其他文字：
{"verdict":"step_outdated|product_bug|environment_issue|unknown","summary":"一句话结论","rationale":"判断依据","stepId":"${failedStep.id}","changes":{"title":"可选的标题","goal":"可选的目标","description":"可选的操作说明","expected":"可选的验收标准","exec":{"kind":"session|terminal","command":"仅 terminal 时可填"}},"weakensAssertion":false}
`
}

export function buildGitImpactPrompt({ commits, diffStat, bizlines, workspaceDir, menuMap = '' }) {
  const lineSummary = bizlines.map(meta => {
    const steps = (meta.steps ?? []).slice(0, 12).map(s => `${s.title}(${[s.menu_name, s.entry_name, s.button_name, s.page_path].filter(Boolean).join('/')})`).join('；')
    return `- ${meta.id} | ${meta.name} | 域：${meta.domain || '未分组'} | 步骤：${steps || '无'}`
  }).join('\n')
  return `任务类型：git_impact
你是试金石（Touchstone）的代码变更影响分析助手。仓库自上次同步点之后出现了新的提交，请判断哪些业务线可能受影响，并给出受影响原因和业务线版本调整建议。

工作目录：${workspaceDir}

新提交（oneline）：
${commits || '（无提交列表）'}

变更统计（diff --stat）：
${diffStat || '（无统计）'}

现有业务线：
${lineSummary || '（暂无业务线）'}
${menuMap ? `\n项目菜单/路由映射（菜单链 => routePath [component]）：
${menuMap}\n` : ''}
要求：
1. 依据提交信息与改动文件路径，判断与哪些业务线的菜单/入口/功能相关。
2. affected 数组中只能使用上面列出的 bizlineId；没有把握时不要硬凑，可为空数组。
3. 如果能够明确推断步骤需要调整，可在该业务线条目的 updatedSteps 中返回完整的新步骤数组（必须保留已有步骤的 id，未提及的步骤原样保留）；如果不确定，updatedSteps 设为 null，只做受影响标记。
4. 最终只输出一个 JSON 对象，不要附加其他文字：
{"summary":"总体影响摘要","affected":[{"bizlineId":"bl_xxx","reason":"受影响原因","updatedSteps":null}]}
`
}

export function buildRewritePrompt({ bizline, version, steps, instruction = '', workspaceDir }) {
  return `任务类型：step_rewrite
你是试金石（Touchstone）的业务线步骤改写助手。请按业务目标与验收语义改写下面这条业务线的步骤，保持业务语言，修正过时、含糊或不一致的入口/操作/验收描述。

业务线：${bizline.name}（${bizline.domain || '未分组'}，编号 ${bizline.code || '-'}）
走通判据：${bizline.criteria || '（未填写）'}
前置依赖：${bizline.dependencies || '（无）'}
清理约定：${bizline.cleanup || '（无）'}
当前版本：v${version.version}
工作目录：${workspaceDir}
${instruction ? `额外改写要求：${instruction}\n` : ''}
待改写步骤（JSON）：
${JSON.stringify(steps, null, 2)}

规则：
1. 保留已有步骤的 id 和顺序；不要凭空增删步骤（除非用户额外要求明确要求）。
2. 保留 stage、data_meta、exec 通道与 material_ids/page_path 绑定；不要清空或弱化 expected。
3. 只输出一个 JSON 对象，不要附加其他文字：
{"summary":"一句话说明改写了什么","steps":[{"id":"保留原 id","title":"...","goal":"...","menu_name":"...","entry_name":"...","button_name":"...","description":"...","expected":"...","stage":"test","page_path":"...","material_ids":[],"data_meta":{},"exec":{"kind":"session"}}]}
`
}

export function buildMenuLoginPrompt({ env, account, apiPath, workspaceDir }) {
  return `任务类型：menu_sync_login
你是试金石（Touchstone）的登录助手。请使用你可用的浏览器/电脑操作工具（CUA 等）打开被测系统并完成登录，然后获取访问菜单接口所需的认证信息。

被测站点：${env.baseUrl}
环境说明：${env.description || '（无）'}
测试账号：角色=${account.roleLabel || '未标注'}；用户名=${account.username}；密码=${account.password}
菜单接口路径：${apiPath}
工作目录：${workspaceDir}

步骤要求：
1. 打开被测站点并进入登录页（如需预置登录模式或 localStorage，按站点实际行为处理）。
2. 用上面的账号登录；验证码如为算术图片，按页面题目计算结果填入；凭据错误立即停止。
3. 登录成功后获取 token：优先从浏览器 Cookie（如 Admin-Token）或 localStorage 中包含 token 的键读取，并一并收集 Cookie。
4. 优先复用项目已有 auto-login/storageState 与浏览器辅助；禁止遍历 cua.listApps() 后对每个应用调用 cua.getApp()；禁止固定等待（waitForTimeout、setTimeout、sleep 等）；验证码走项目现有 auto-login/captcha 流程或对已授权目标浏览器窗口截图，禁止新建验证码查看窗口或安装 OCR 库。
5. 最终只输出一个 JSON 对象，不要附加其他文字：
{"token":"认证 token，可为空","cookieHeader":"可直接用于 HTTP 请求的 Cookie 头，如 name=value; other=value","note":"可选说明"}
`
}

export function buildMenuMatchPrompt({ catalog, steps }) {
  const lines = [
    '任务类型：menu_match',
    '你是测试平台的项目页面匹配助手。根据被测系统的菜单目录，为业务线测试步骤挑出它实际操作的页面。',
    '规则：1) 只能从给定菜单目录里选择 route_path，绝不编造；',
    '2) 不确定、H5/移动端、跨系统、只有操作动作而看不出页面的步骤不要输出；',
    '3) 每个步骤最多选一个最匹配页面；',
    '4) 只输出 JSON 数组，格式 [{"stepId":"原样返回步骤 id","routePath":"/x/y"}]；没有可匹配的返回 []。',
    '',
    '被测系统菜单目录（菜单层级 => routePath）：',
    catalog || '（空）',
    '',
    '待匹配步骤：',
  ]
  for (const s of steps) {
    lines.push(`- stepId=${s.id}；业务线=${s.lineCode} ${s.lineName}；标题=${s.title}；菜单名=${s.menuName}；入口=${s.entryName}；说明=${s.description}`)
  }
  lines.push('', '请只输出 JSON 数组，没有把握的步骤不要输出。')
  return lines.join('\n')
}
