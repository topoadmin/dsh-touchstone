import {
  activateVersion, applySteps, createBizline, diffSteps, dismissVersion, getBizline, listBizlines,
  listRuns, listVersions, readRun, readVersion, summarizeDiff,
} from './store.js'
import { activeRunId, cancelRun, startRun, waitForRun, workspaceOfAgent } from './runner.js'
import { getGitStatus, syncGit } from './git.js'
import {
  checkRunReadiness, configOverview, listAccounts, listEnvironments, listMaterials, listMenus, listRules, selectActiveEnvironment,
} from './config-store.js'
import { ACTION_DSL_HELP, normalizeActions } from './action-dsl.js'
import { runActionScript } from './action-executor.js'
import { capturePendingActionScript } from './script-cache.js'

const str = (description, extra = {}) => ({ type: 'string', description, ...extra })
const int = (description, extra = {}) => ({ type: 'integer', description, ...extra })

export const STEP_PARAM_SCHEMA = {
  type: 'object',
  description: '步骤定义；修改已有步骤请保留其 id，未提及的步骤原样保留',
  properties: {
    id: str('步骤 ID（已有步骤必须保留；新增步骤可省略）'),
    title: str('步骤标题'),
    goal: str('目标：这一步要完成/验证什么（业务语言）'),
    menu_name: str('菜单名称（可选）'),
    entry_name: str('入口名称（可选）'),
    button_name: str('按钮名称（可选）'),
    description: str('操作说明'),
    expected: str('验收标准（可观察的业务结果，不要写死提示原文，不要弱化或清空）'),
    page_path: str('页面地址/站内路由（可选，如 /system/auth/dept；可从项目菜单匹配）'),
    material_ids: { type: 'array', items: { type: 'string' }, description: '绑定的测试素材 id 列表（可选）' },
    stage: { type: 'string', enum: ['prepare', 'check', 'test'], description: '步骤阶段：prepare 数据准备 / check 前置检查 / test 业务测试（默认 test）' },
    data_meta: { type: 'object', description: '阶段元数据（可选）', additionalProperties: true },
    exec: {
      type: 'object',
      description: '执行通道：{ kind: "session" | "terminal", command?: string, timeoutMs?: number }；默认 session；terminal 必须提供 command',
      properties: {
        kind: { type: 'string', enum: ['session', 'terminal'] },
        command: str('终端通道执行的命令/脚本（terminal 必填）'),
        timeoutMs: { type: 'integer', description: '命令超时（毫秒，可选）' },
      },
      additionalProperties: true,
    },
  },
  additionalProperties: true,
}

function defineTool(tool) {
  return {
    name: tool.name,
    description: tool.description,
    parameters: {
      type: 'object',
      properties: tool.properties ?? {},
      required: tool.required ?? [],
      additionalProperties: false,
    },
    output: {
      schema: { type: 'object' },
      render: (_args, value) => [{ type: 'text', text: JSON.stringify(value, null, 2) }],
      presentationMeta: (_args, value) => value,
    },
    execute: tool.execute,
  }
}

function versionSummary(version) {
  return {
    version: version.version,
    status: version.status,
    source: version.source,
    note: version.note,
    baseVersion: version.baseVersion,
    createdAt: version.createdAt,
    analysis: version.analysis ?? null,
  }
}

export function registerTools(ctx) {
  const tools = ctx.get('tools')
  if (!tools) return

  const list = [
    defineTool({
      name: 'touchstone_project_status',
      description: '查看当前工作区的试金石概览：业务线数量、生效/待启用版本统计、运行中的测试、Git 同步状态。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const metas = await listBizlines(ws)
        let proposedCount = 0
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id)
          proposedCount += versions.filter(v => v.status === 'proposed').length
        }
        const gitStatus = await getGitStatus(ctx, ws)
        return {
          ok: true,
          workspaceDir: ws,
          bizlineCount: metas.length,
          proposedVersionCount: proposedCount,
          activeRunId: activeRunId(ws),
          git: {
            isGit: gitStatus.isGit, branch: gitStatus.branch, head: gitStatus.head,
            pending: gitStatus.pending, commitCount: gitStatus.commitCount,
          },
          bizlines: metas.map(m => ({ id: m.id, name: m.name, domain: m.domain, activeVersion: m.activeVersion, latestVersion: m.latestVersion })),
        }
      },
    }),
    defineTool({
      name: 'touchstone_bizline_list',
      description: '列出当前工作区的业务线（含所属域、生效版本、最新版本、待启用版本、Git 受影响标记、最近运行）。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const metas = await listBizlines(ws)
        const bizlines = []
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id)
          bizlines.push({
            id: meta.id, name: meta.name, domain: meta.domain, description: meta.description,
            activeVersion: meta.activeVersion, latestVersion: meta.latestVersion,
            proposedVersions: versions.filter(v => v.status === 'proposed').map(v => ({ version: v.version, source: v.source, note: v.note })),
            impacted: meta.impacted, lastRun: meta.lastRun,
          })
        }
        return { ok: true, count: bizlines.length, activeRunId: activeRunId(ws), bizlines }
      },
    }),
    defineTool({
      name: 'touchstone_bizline_get',
      description: '读取单条业务线详情与指定版本（默认最新版本）的完整步骤（含稳定 step id），修改步骤前必须先调用本工具。',
      properties: {
        bizline_id: str('业务线 ID（如 bl_xxxx）'),
        version: int('要读取的版本号（可选，默认最新版本）'),
      },
      required: ['bizline_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const meta = await getBizline(ws, String(args.bizline_id))
        const versions = await listVersions(ws, meta.id)
        const targetVersion = args.version != null ? Number(args.version) : meta.latestVersion
        const version = await readVersion(ws, meta.id, targetVersion)
        let diff = null
        if (version.version !== meta.activeVersion) {
          try {
            const active = await readVersion(ws, meta.id, meta.activeVersion)
            diff = diffSteps(active.steps, version.steps)
          } catch { diff = null }
        }
        return {
          ok: true,
          bizline: meta,
          version: {
            bizlineId: version.bizlineId, version: version.version, status: version.status,
            source: version.source, note: version.note, baseVersion: version.baseVersion,
            createdAt: version.createdAt, steps: version.steps, analysis: version.analysis ?? null,
          },
          versions: versions.map(versionSummary),
          diffToActive: diff,
        }
      },
    }),
    defineTool({
      name: 'touchstone_bizline_create',
      description: '在当前工作区新建一条业务线（初始版本 v1 直接生效）。steps 字段格式见步骤 schema；不填则创建一个占位步骤。',
      properties: {
        name: str('业务线名称（必填）'),
        domain: str('所属域（默认“未分组”）'),
        description: str('业务线说明'),
        dependencies: str('前置依赖'),
        criteria: str('通过标准'),
        cleanup: str('清理说明'),
        prerequisites: { type: 'array', items: { type: 'object', additionalProperties: true }, description: '前置数据要求列表（可选）' },
        steps: { type: 'array', items: STEP_PARAM_SCHEMA, description: '步骤列表（可选）' },
        note: str('版本备注'),
      },
      required: ['name'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const result = await createBizline(ws, {
          name: args.name, domain: args.domain, description: args.description,
          dependencies: args.dependencies, criteria: args.criteria, cleanup: args.cleanup,
          prerequisites: args.prerequisites, steps: args.steps, note: args.note,
          source: 'chat', createdBy: 'chat',
        })
        return {
          ok: true,
          bizline: result.bizline,
          version: result.version.version,
          status: result.version.status,
          message: `已创建业务线「${result.bizline.name}」（${result.bizline.id}），初始版本 v1 已生效`,
        }
      },
    }),
    defineTool({
      name: 'touchstone_bizline_apply_steps',
      description: '基于 base_version 原子提交业务线的完整新步骤列表，生成一个“待启用版本”（不会自动生效，运行默认仍用生效版本）。修改前必须先调用 touchstone_bizline_get 并保留未改动步骤的 id。',
      properties: {
        bizline_id: str('业务线 ID'),
        base_version: int('当前最新版本号（来自 touchstone_bizline_get 的 bizline.latestVersion）'),
        steps: { type: 'array', items: STEP_PARAM_SCHEMA, description: '完整的步骤数组（含未修改的步骤）' },
        note: str('本次修改说明（一句话）'),
      },
      required: ['bizline_id', 'base_version', 'steps'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const result = await applySteps(ws, {
          bizlineId: String(args.bizline_id),
          baseVersion: Number(args.base_version),
          steps: args.steps,
          note: args.note,
          source: 'chat',
          createdBy: 'chat',
        })
        return {
          ok: true,
          bizlineId: result.bizline.id,
          bizlineName: result.bizline.name,
          newVersion: result.version.version,
          status: result.version.status,
          activeVersion: result.bizline.activeVersion,
          latestVersion: result.bizline.latestVersion,
          diff: result.diff,
          diffSummary: result.summary,
          note: result.version.note,
          message: `已生成待启用版本 v${result.version.version}（当前生效版本仍为 v${result.bizline.activeVersion}）。请在界面点击“设为生效”或使用命令 /touchstone-activate 切换。`,
        }
      },
    }),
    defineTool({
      name: 'touchstone_bizline_versions',
      description: '查看某条业务线的全部版本列表（含状态、来源、说明与时间）。',
      properties: { bizline_id: str('业务线 ID') },
      required: ['bizline_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const meta = await getBizline(ws, String(args.bizline_id))
        const versions = await listVersions(ws, meta.id)
        return { ok: true, bizlineId: meta.id, name: meta.name, activeVersion: meta.activeVersion, latestVersion: meta.latestVersion, versions: versions.map(versionSummary) }
      },
    }),
    defineTool({
      name: 'touchstone_run_start',
      description: '发起一条业务线的测试运行（后台执行），默认使用当前生效版本；可指定 version 用待启用版本跑一次。立即返回 runId。',
      properties: {
        bizline_id: str('业务线 ID'),
        version: int('可选的版本号（默认使用生效版本）'),
      },
      required: ['bizline_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const preferred = exec.agent?.model?.current?.()
        const { run } = await startRun(ctx, {
          workspaceDir: ws,
          bizlineId: String(args.bizline_id),
          version: args.version,
          modelSelection: preferred,
          source: 'chat',
        })
        return {
          ok: true,
          runId: run.id,
          bizlineId: run.bizlineId,
          bizlineName: run.bizlineName,
          version: run.version,
          status: run.status,
          message: `已发起运行 ${run.id}（${run.bizlineName} v${run.version}），可调用 touchstone_run_wait 等待或 touchstone_run_get 查询`,
        }
      },
    }),
    defineTool({
      name: 'touchstone_run_get',
      description: '查看某次测试运行的进度、各步骤结果摘要与自愈状态。',
      properties: { run_id: str('运行 ID（run_xxx）') },
      required: ['run_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const run = await readRun(ws, String(args.run_id))
        return { ok: true, run }
      },
    }),
    defineTool({
      name: 'touchstone_run_list',
      description: '列出当前工作区的测试运行记录（可按业务线过滤）。',
      properties: {
        bizline_id: str('业务线 ID（可选）'),
        limit: int('最多返回条数（默认 10）'),
      },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const runs = await listRuns(ws, args.bizline_id ? String(args.bizline_id) : undefined)
        const limit = Math.min(Math.max(Number(args.limit) || 10, 1), 50)
        return {
          ok: true,
          runs: runs.slice(0, limit).map(r => ({
            id: r.id, bizlineId: r.bizlineId, bizlineName: r.bizlineName, version: r.version,
            status: r.status, startedAt: r.startedAt, finishedAt: r.finishedAt, summary: r.summary,
            healStatus: r.heal?.status ?? null, healProposalVersion: r.heal?.proposalVersion ?? null,
          })),
        }
      },
    }),
    defineTool({
      name: 'touchstone_run_cancel',
      description: '取消一次正在运行的测试。',
      properties: { run_id: str('运行 ID') },
      required: ['run_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const result = await cancelRun(ctx, ws, String(args.run_id))
        return { ok: result.ok, message: result.alreadyFinished ? '运行已结束，无需取消' : result.ok ? '已请求取消运行' : result.message, status: result.run?.status }
      },
    }),
    defineTool({
      name: 'touchstone_run_wait',
      description: '等待一次测试运行结束（可设超时）；超时返回 finished=false 且不算错误，可继续等待。',
      properties: {
        run_id: str('运行 ID'),
        timeout_ms: int('等待超时毫秒数（默认 30000）'),
      },
      required: ['run_id'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const timeoutMs = Math.min(Math.max(Number(args.timeout_ms) || 30000, 1000), 600000)
        const result = await waitForRun(ctx, ws, String(args.run_id), { timeoutMs, signal: exec.signal })
        const run = result.run
        return {
          ok: true,
          finished: result.finished,
          runId: run.id,
          status: run.status,
          summary: run.summary,
          steps: run.steps.map(s => ({ stepId: s.stepId, title: s.title, channel: s.channel, status: s.status, error: s.error })),
          heal: run.heal,
          reportPath: run.reportPath,
          message: result.finished ? `运行已结束：${run.status}` : '等待超时，运行仍在进行，可继续等待',
        }
      },
    }),
    defineTool({
      name: 'touchstone_heal_proposals',
      description: '列出当前所有待启用版本（来自聊天修改、自愈建议、Git 影响调整、手工编辑），含来源与说明。',
      properties: { bizline_id: str('可选：只看某条业务线') },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const metas = args.bizline_id ? [await getBizline(ws, String(args.bizline_id))] : await listBizlines(ws)
        const proposals = []
        for (const meta of metas) {
          const versions = await listVersions(ws, meta.id)
          const active = versions.find(v => v.version === meta.activeVersion)
          for (const version of versions.filter(v => v.status === 'proposed')) {
            const diff = active ? diffSteps(active.steps, version.steps) : null
            proposals.push({
              bizlineId: meta.id, bizlineName: meta.name, version: version.version, source: version.source,
              note: version.note, createdAt: version.createdAt, analysis: version.analysis ?? null,
              diff, diffSummary: diff ? summarizeDiff(diff) : '',
            })
          }
        }
        return { ok: true, count: proposals.length, proposals }
      },
    }),
    defineTool({
      name: 'touchstone_git_sync',
      description: '对比上次 Git 同步点之后的提交，由 dsh 会话分析受影响业务线，标记“有版本改动/待重测”，必要时生成待启用版本。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const preferred = exec.agent?.model?.current?.()
        const result = await syncGit(ctx, ws, { modelSelection: preferred, signal: exec.signal })
        return result
      },
    }),
    defineTool({
      name: 'touchstone_config_summary',
      description: '查看当前工作区项目配置概览（启用被测地址、账号、素材、菜单同步状态、规则数）及运行就绪情况；不返回密码。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const [config, readiness] = await Promise.all([configOverview(ws), checkRunReadiness(ws)])
        return { ok: true, workspaceDir: ws, config, readiness }
      },
    }),
    defineTool({
      name: 'touchstone_environment_list',
      description: '列出项目配置中的被测地址（PC/H5 站点），含启用状态。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        return { ok: true, items: await listEnvironments(ws) }
      },
    }),
    defineTool({
      name: 'touchstone_account_list',
      description: '列出测试账号本（仅角色、用户名、备注、启用状态与是否已设置密码；不返回密码）。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        return { ok: true, items: await listAccounts(ws) }
      },
    }),
    defineTool({
      name: 'touchstone_material_list',
      description: '列出测试素材库（素材 id、名称、用途、文件名、大小等元数据）。',
      properties: { keyword: str('可选关键词（匹配名称/用途/文件名）') },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const items = await listMaterials(ws, { keyword: args.keyword || '' })
        return { ok: true, count: items.length, items }
      },
    }),
    defineTool({
      name: 'touchstone_menu_list',
      description: '查询已同步的项目菜单页与菜单同步状态（支持关键词）。',
      properties: { keyword: str('可选关键词（菜单链/名称/路由/组件）'), page: int('页码，默认 1') },
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        return { ok: true, ...(await listMenus(ws, { keyword: args.keyword || '', page: args.page || 1, pageSize: 50 })) }
      },
    }),
    defineTool({
      name: 'touchstone_rule_list',
      description: '列出项目规则库（always_on 与关键词触发规则及修订历史）。',
      execute: async (_args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        const data = await listRules(ws)
        return { ok: true, count: data.items.length, items: data.items, revisions: data.revisions }
      },
    }),
    defineTool({
      name: 'touchstone_run_actions',
      description: `用固定动作清单（DSL）执行浏览器操作与断言，成功后会按业务线/版本/步骤缓存动作脚本，后续运行可直接回放。优先用它代替自由编写 Playwright 代码。\n${ACTION_DSL_HELP}`,
      properties: {
        actions: {
          type: 'array',
          description: `按顺序执行的动作清单；${ACTION_DSL_HELP}`,
          items: { type: 'object', additionalProperties: true },
        },
        summary: str('一句话说明本脚本做什么（可选）'),
        storage_state: str('已保存的登录态文件，相对工作目录的路径（如 tests/reports/.auth/state.json；可选）'),
        base_url: str('站点基础地址（可选，默认取项目启用环境地址）'),
        headless: { type: 'boolean', description: '是否无头运行浏览器（默认 true）' },
      },
      required: ['actions'],
      execute: async (args, exec) => {
        const ws = workspaceOfAgent(ctx, exec.agent)
        let actions
        try {
          actions = normalizeActions(args.actions, null)
        } catch (error) {
          return { ok: false, error: String(error?.message ?? error), evidence: [] }
        }
        let baseURL = args.base_url || undefined
        if (!baseURL) {
          try {
            const env = selectActiveEnvironment(await listEnvironments(ws))
            if (env?.baseUrl) baseURL = String(env.baseUrl).replace(/\/+$/, '')
          } catch { /* ignore */ }
        }
        const options = {
          ...(args.storage_state ? { storageState: String(args.storage_state) } : {}),
          ...(baseURL ? { baseURL } : {}),
          headless: args.headless !== false,
        }
        try {
          const result = await runActionScript({ workspaceDir: ws, actions, options, signal: exec.signal })
          const sessionId = exec.agent?.id
          const captured = sessionId ? capturePendingActionScript(sessionId, {
            actions,
            options,
            summary: String(args.summary || result.summary || '').trim(),
            result,
          }) : false
          return {
            ok: true,
            passed: true,
            summary: result.summary,
            evidence: result.evidence,
            actionCount: result.actionCount,
            checkCount: result.checkCount,
            durationMs: result.durationMs,
            finalUrl: result.finalUrl,
            cacheCandidate: captured,
            message: `动作脚本一次执行通过：${result.actionCount} 个动作（${result.checkCount} 个校验），耗时 ${result.durationMs}ms`,
          }
        } catch (error) {
          return {
            ok: false,
            passed: false,
            error: String(error?.message ?? error),
            failedAction: error?.actionIndex ?? null,
            evidence: error?.evidence || [],
          }
        }
      },
    }),
  ]

  for (const tool of list) tools.register(tool)
}
