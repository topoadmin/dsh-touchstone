/**
 * 仅用于本地验证的离线 mock 模型适配器（不随插件发布）。
 * 支持：
 * - 普通聊天：可按提示词 “MOCK_TOOL:touchstone_xxx” 与 “MOCK_ARGS:{...}” 发起工具调用；
 * - 任务类型：step_execution / self_heal / git_impact 返回对应结构化 JSON。
 */
import { LlmAdapter } from 'file:///D:/AIAPP/deepseek-harness/node_modules/@deepseek-ai/dsh-llm/lib/index.js'

function messageText(message) {
  const parts = []
  for (const item of message?.content ?? []) {
    if (item?.type === 'text') parts.push(item.text)
  }
  return parts.join('\n')
}

function lastUserText(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i]?.role === 'user') return messageText(messages[i])
  }
  return ''
}

function lastToolResult(messages) {
  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i]?.role === 'tool') return messageText(messages[i])
  }
  return ''
}

function textChunks(text) {
  return [
    { type: 'block-start', index: 0, blockType: 'text' },
    { type: 'text-delta', index: 0, text },
    { type: 'block-end', index: 0, block: { type: 'text', text } },
    { type: 'usage', usage: { inputTokens: 12, outputTokens: 6 } },
    { type: 'finish', reason: { kind: 'stop' } },
  ]
}

function toolCallChunks(id, name, args) {
  return [
    { type: 'block-start', index: 0, blockType: 'tool-call' },
    { type: 'tool-call-delta', index: 0, id, name, argumentsDelta: args },
    { type: 'block-end', index: 0, block: { type: 'tool-call', id, name, arguments: args } },
    { type: 'usage', usage: { inputTokens: 10, outputTokens: 5 } },
    { type: 'finish', reason: { kind: 'tool-calls' } },
  ]
}

class MockAdapter extends LlmAdapter {
  async *stream(options) {
    const messages = options.messages ?? []
    const prompt = lastUserText(messages)
    const allUser = messages.filter(m => m?.role === 'user').map(messageText).join('\n')
    const tools = (options.tools ?? []).map(t => t.name)
    const toolResult = lastToolResult(messages)
    const hasToolResult = Boolean(toolResult)

    if (/任务类型：step_execution/.test(allUser) && !hasToolResult) {
      const failed = allUser.includes('MOCK_FAIL')
      const result = {
        passed: !failed,
        summary: failed ? '步骤执行失败（mock 模拟）' : '步骤执行通过（mock）',
        details: failed ? 'MOCK_FAIL 触发的模拟失败' : 'mock 模拟的实际操作与验证通过',
      }
      yield* textChunks(JSON.stringify(result))
      return
    }

    if (/任务类型：self_heal/.test(allUser) && !hasToolResult) {
      const stepMatch = allUser.match(/失败步骤 ID：(\S+)/)
      const stepId = stepMatch ? stepMatch[1].trim() : ''
      const result = {
        verdict: 'step_outdated',
        summary: '步骤操作说明已过时（mock 自愈）',
        rationale: 'mock 模拟分析：页面交互已调整，步骤说明需要同步',
        stepId,
        changes: { description: '按最新页面操作（mock 自愈修正）' },
        weakensAssertion: false,
      }
      yield* textChunks(JSON.stringify(result))
      return
    }

    if (/任务类型：git_impact/.test(allUser) && !hasToolResult) {
      const ids = [...allUser.matchAll(/^- (bl_[a-z0-9]+) \| ([^|]+?) \|/gm)].map(m => ({ id: m[1].trim(), name: m[2].trim() }))
      const target = ids[0]
      const result = {
        summary: target ? `检测到与「${target.name}」相关的代码改动（mock）` : '未发现明显受影响业务线（mock）',
        affected: target ? [{ bizlineId: target.id, reason: '相关页面有代码改动（mock）', updatedSteps: null }] : [],
      }
      yield* textChunks(JSON.stringify(result))
      return
    }

    if (!hasToolResult) {
      const requested = prompt.match(/MOCK_TOOL:(touchstone_[a-z_]+)/)
      const toolName = requested ? requested[1] : (tools.includes('touchstone_ping') ? 'touchstone_ping' : null)
      if (toolName && tools.includes(toolName)) {
        const argsMatch = prompt.match(/MOCK_ARGS:(\{[\s\S]*?\})/)
        const args = argsMatch ? argsMatch[1] : (toolName === 'touchstone_ping' ? JSON.stringify({ message: '来自 mock 模型的问候' }) : '{}')
        const id = `mock-call-${Date.now()}`
        yield* toolCallChunks(id, toolName, args)
        return
      }
      yield* textChunks(tools.length === 0 ? '试金石原型会话' : '未调用工具（mock）')
      return
    }

    yield* textChunks(`工具调用完成，收到的结果是：${toolResult}`)
  }
}

export const name = 'spike-mock-llm'
export const inject = ['llm']

export function apply(ctx) {
  ctx.llm.registerAdapter(['mock'], new MockAdapter())
}
