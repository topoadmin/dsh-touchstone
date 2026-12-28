export const DATA_DIR = '.dsh-touchstone'

export const TOOL_NAMES = [
  'touchstone_project_status',
  'touchstone_bizline_list',
  'touchstone_bizline_get',
  'touchstone_bizline_create',
  'touchstone_bizline_apply_steps',
  'touchstone_bizline_versions',
  'touchstone_run_start',
  'touchstone_run_get',
  'touchstone_run_list',
  'touchstone_run_cancel',
  'touchstone_run_wait',
  'touchstone_heal_proposals',
  'touchstone_git_sync',
  'touchstone_config_summary',
  'touchstone_environment_list',
  'touchstone_account_list',
  'touchstone_material_list',
  'touchstone_menu_list',
  'touchstone_rule_list',
  'touchstone_run_actions',
]

export const GUIDE_TEXT = `当用户提到试金石、业务线测试、测试步骤、项目配置（被测地址/测试账号本/测试素材库/项目菜单/业务域/项目规则）、发起/查看/取消测试运行、自愈建议或 Git 代码变更同步时，使用 touchstone_ 系列工具。账号列表工具不返回密码，密码只保存在本地 secrets.local.json。修改业务线步骤前必须先调用 touchstone_bizline_get 读取最新版本与带 id 的步骤，再用 touchstone_bizline_apply_steps 基于 base_version 提交新版本（只做最小修改，未提及的步骤保留原 id）。写入会生成“待启用版本”，不会自动生效；生效版本由用户在界面或人工命令中切换。`

export const SKILL_DESCRIPTION = '试金石（千锤百测 · 真金自现）的使用说明：如何读取、修改、运行和同步业务线步骤。'

export const SKILL_CONTENT = `# 试金石业务线步骤编辑与运行

## 数据位置
每个 dsh 工作区对应一个测试项目，数据保存在工作区根目录 \`.dsh-touchstone/\` 下，随 Git 共享。

## 步骤字段
- \`title\` 步骤标题
- \`goal\` 目标（业务语言）
- \`description\` 操作说明
- \`expected\` 验收标准（可观察的业务结果）
- \`menu_name\` / \`entry_name\` / \`button_name\` 页面入口线索（可选）
- \`stage\` 阶段：\`prepare\` / \`check\` / \`test\`（默认 test）
- \`page_path\` 页面地址/站内路由（可选）
- \`material_ids\` 绑定的测试素材 id 列表（可选）
- \`exec.kind\` 执行通道：\`session\`（dsh 会话执行，默认）或 \`terminal\`（dsh 终端脚本，需提供 \`exec.command\`）

## 项目配置
- 配置保存在工作区 \`.dsh-touchstone/config/\`（environments/accounts/materials/domains/rules.json）与 \`menus.json\`；账号密码只存本地 \`secrets.local.json\`（不入 Git）。
- 只读工具：\`touchstone_config_summary\`、\`touchstone_environment_list\`、\`touchstone_account_list\`、\`touchstone_material_list\`、\`touchstone_menu_list\`、\`touchstone_rule_list\`。修改配置由用户在「项目配置」页签操作。

## 编辑规则
1. 修改前必须先 \`touchstone_bizline_get\` 获取当前最新版本与带 \`id\` 的完整步骤。
2. 只做最小修改：用户没提到的步骤原样保留（含 \`id\`、字段顺序）；新增步骤可以不填 \`id\`，由插件分配。
3. 调用 \`touchstone_bizline_apply_steps\` 时传入 \`bizline_id\`、\`base_version\`（刚读到的 latestVersion）、完整 \`steps\` 数组和一句 \`note\`。
4. 写入成功后是“待启用版本”，运行默认仍使用生效版本；如需切换生效版本，请提示用户在界面点击“设为生效”或使用命令 \`/touchstone-activate\`。
5. 不要弱化验收标准（如把 expected 清空）来让步骤通过。

## 运行与结果
- 用 \`touchstone_run_start\` 发起运行（默认生效版本；可指定 version 用待启用版本跑一次），返回 runId。
- 用 \`touchstone_run_get\` 或 \`touchstone_run_wait\` 查看进度与结果。
- 失败后插件会自动生成自愈建议（待启用版本），可用 \`touchstone_heal_proposals\` 查看。
- 用 \`touchstone_git_sync\` 对比上次同步点之后的 Git 提交并分析受影响业务线。

## 示例
用户：“给订单管理业务线加一步：点击导出后检查下载文件存在”
1. \`touchstone_bizline_get({ bizline_id })\` 读取最新版本（如 v3）和步骤。
2. 在 steps 末尾加入新步骤（exec.kind=session，goal/expected 写清楚）。
3. \`touchstone_bizline_apply_steps({ bizline_id, base_version: 3, steps, note: "新增导出校验步骤" })\`。
4. 回复：已生成待启用版本 v4，需在界面确认后生效。
`
