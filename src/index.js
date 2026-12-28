import {
  GUIDE_TEXT, SKILL_CONTENT, SKILL_DESCRIPTION,
} from './constants.js'
import { registerTools } from './tools.js'
import { listWorkspaces, registerApiRoutes, resolveWorkspace } from './api.js'
import {
  activateVersion, getBizline, listBizlines, listVersions,
} from './store.js'
import { activeRunId, workspaceOfAgent } from './runner.js'
import { syncGit } from './git.js'
import { checkRunReadiness, configOverview } from './config-store.js'
import { isMenuSyncing, startMenuSync } from './menu-sync.js'

export const name = 'dsh-touchstone'

export const inject = ['tools']

function parseActivationInput(raw) {
  const parts = String(raw || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length < 2) return null
  const bizlineId = parts[0]
  const version = Number(String(parts[1]).replace(/^v/i, ''))
  if (!bizlineId || !Number.isInteger(version)) return null
  return { bizlineId, version }
}

export function apply(ctx) {
  // 1) 面向聊天模型的业务工具
  registerTools(ctx)

  // 2) 浏览器内嵌界面调用的 /api/touchstone/* 接口（需要 dsh connection 服务就绪）
  ctx.inject(['connection'], () => {
    registerApiRoutes(ctx)
  })

  // 3) 内置技能与系统提示简短指引（按需加载，不塞满上下文）
  ctx.inject(['skills'], (scoped) => {
    const skills = scoped.get('skills')
    if (!skills?.register) return
    scoped.effect(() => skills.register({
      name: 'touchstone-bizline-editing',
      description: SKILL_DESCRIPTION,
      whenToUse: '需要读取、创建、修改试金石业务线步骤或运行、同步业务线时',
      content: SKILL_CONTENT,
      invocation: { modelInvocable: true, userInvocable: true },
    }))
  })

  ctx.inject(['systemPrompt'], (scoped) => {
    const systemPrompt = scoped.get('systemPrompt')
    if (!systemPrompt?.section) return
    scoped.effect(() => systemPrompt.section({
      name: 'touchstone:guide',
      order: 850,
      text: GUIDE_TEXT,
      interpolate: false,
    }))
  })

  // 4) 人工命令：查看状态、手工激活版本（人工确认后生效）、手动同步 Git
  ctx.inject(['commands'], (scoped) => {
    const commands = scoped.get('commands')
    if (!commands?.register) return
    scoped.effect(() => commands.register({
      definitionId: 'dsh-touchstone:status',
      name: 'touchstone-status',
      description: '查看当前工作区的试金石概览（业务线、待启用版本、运行状态）',
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent)
          const metas = await listBizlines(ws)
          let proposed = 0
          for (const meta of metas) {
            const versions = await listVersions(ws, meta.id)
            proposed += versions.filter(v => v.status === 'proposed').length
          }
          const running = activeRunId(ws)
          const lines = [
            `试金石概览（${ws}）`,
            `业务线：${metas.length} 条，待启用版本：${proposed} 个`,
            running ? `正在运行：${running}` : '当前没有运行中的测试',
            ...metas.slice(0, 12).map(m => `- ${m.name}（${m.id}）v${m.activeVersion}${m.latestVersion !== m.activeVersion ? ` → 最新 v${m.latestVersion}` : ''}`),
          ]
          return { kind: 'success', text: lines.join('\n') }
        } catch (error) {
          return { kind: 'error', text: String(error?.message ?? error) }
        }
      },
    }))

    scoped.effect(() => commands.register({
      definitionId: 'dsh-touchstone:activate',
      name: 'touchstone-activate',
      description: '手工启用业务线的某个待启用版本（人工确认后生效）',
      input: { hint: '<业务线ID> <版本号>，例如 bl_abc123 4' },
      handler: async (invocation) => {
        const parsed = parseActivationInput(invocation.rawInput)
        if (!parsed) return { kind: 'error', text: '用法：/touchstone-activate <业务线ID> <版本号>，例如 /touchstone-activate bl_abc123 4' }
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent)
          const meta = await getBizline(ws, parsed.bizlineId)
          const result = await activateVersion(ws, parsed.bizlineId, parsed.version)
          return { kind: 'success', text: `已启用「${meta.name}」v${result.version.version}（原生效版本 v${result.previousVersion ?? result.version.version} 已归档）` }
        } catch (error) {
          return { kind: 'error', text: String(error?.message ?? error) }
        }
      },
    }))

    scoped.effect(() => commands.register({
      definitionId: 'dsh-touchstone:sync',
      name: 'touchstone-sync',
      description: '对比上次同步点之后的 Git 提交并分析受影响业务线',
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent)
          const result = await syncGit(ctx, ws, { modelSelection: invocation.agent?.model?.current?.(), signal: invocation.signal })
          if (!result.ok) return { kind: 'error', text: result.message || '同步失败' }
          if (result.upToDate) return { kind: 'success', text: result.summary || '没有新的代码提交' }
          const affected = (result.affected || []).map(a => `${a.name}${a.proposalVersion ? ` → 待启用 v${a.proposalVersion}` : ''}：${a.reason || ''}`).join('\n')
          return { kind: 'success', text: `Git 同步完成：${result.summary || ''}\n${affected || '没有受影响的业务线'}` }
        } catch (error) {
          return { kind: 'error', text: String(error?.message ?? error) }
        }
      },
    }))

    scoped.effect(() => commands.register({
      definitionId: 'dsh-touchstone:config',
      name: 'touchstone-config',
      description: '查看项目配置摘要（被测地址、账号、素材、菜单同步、规则）与运行就绪情况',
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent)
          const [config, readiness] = await Promise.all([configOverview(ws), checkRunReadiness(ws)])
          const lines = [
            `项目配置概览（${ws}）`,
            `被测地址：${config.environments.active ? `${config.environments.active.name}（${config.environments.active.baseUrl}）` : '未配置启用环境'}（共 ${config.environments.total} 个）`,
            `测试账号：启用 ${config.accounts.active} / 共 ${config.accounts.total}，未设密码 ${config.accounts.withoutPassword}`,
            `测试素材：${config.materials.total} 个（仅本地保存）`,
            `项目菜单：${config.menus.menuCount} 条，同步状态 ${config.menus.status}${config.menus.syncedAt ? `（${config.menus.syncedAt}）` : ''}，过期步骤 ${config.menus.staleCount}`,
            `项目规则：启用 ${config.rules.enabled} / 共 ${config.rules.total}，修订 ${config.rules.revisions} 条`,
            readiness.ok ? '运行就绪：可以发起运行' : `运行未就绪：${readiness.issues.join('；')}`,
            ...readiness.warnings.map(w => `- 警告：${w}`),
          ]
          return { kind: 'success', text: lines.join('\n') }
        } catch (error) {
          return { kind: 'error', text: String(error?.message ?? error) }
        }
      },
    }))

    scoped.effect(() => commands.register({
      definitionId: 'dsh-touchstone:menu-sync',
      name: 'touchstone-menu-sync',
      description: '触发项目菜单同步（dsh 会话登录 → 抓菜单 → 规则/AI 匹配 → 回写步骤 page_path）',
      handler: async (invocation) => {
        try {
          const ws = workspaceOfAgent(ctx, invocation.agent)
          if (isMenuSyncing(ws)) return { kind: 'error', text: '菜单同步正在进行中，请稍候' }
          await startMenuSync(ctx, ws, { modelSelection: invocation.agent?.model?.current?.() })
          return { kind: 'success', text: '已开始菜单同步，完成后可在「项目配置 → 项目菜单」查看结果。' }
        } catch (error) {
          return { kind: 'error', text: String(error?.message ?? error) }
        }
      },
    }))
  })

  // 5) API 占位说明（workspaces 辅助重新导出供测试/调试使用）
  void listWorkspaces
  void resolveWorkspace
}
