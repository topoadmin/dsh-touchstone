# dsh-touchstone 可行性调研报告

> 调研日期：2026-12-28
> 调研对象：DeepSeek Harness `@deepseek-ai/dsh@0.4.0-rc.1`（本机 `<dsh-install>`）
> 范围：基于 dsh 从零开发、供应用市场上架的试金石（Touchstone）插件；不复用现有试金石平台代码。
> 证据主要来自本机已安装包内文档：`node_modules/@deepseek-ai/dsh/docs/` 及各 `@deepseek-ai/dsh-*` 包的 `README.zh.md` 与 `src/`。

## 1. 结论摘要

**结论：可行。** 产品所需能力基本都落在 dsh 0.4.0-rc.1 已公开发布文档的扩展点上，不需要改 dsh 源码，也不需要额外服务器；唯一需要自己补工程能力的是“外部浏览器端插件的打包链路”（dsh 的客户端构建预设未随包发布），以及 dsh 仍处于预发布阶段带来的接口变动风险。

| 能力 | 可行性 | 关键依据 | 备注 |
|---|---|---|---|
| 宿主业务插件（工具、命令、文件存储、后台任务） | 高 | `defineTool`、`ctx.commands`、`ctx.jobs`、`ctx.shell`、`ctx.agents` | 外部独立仓库可完成 |
| 在官方聊天里读写业务线步骤 | 高 | 工具自动进入聊天模型可调用面；`presentationMeta` + `tool.call.toolview` 定制卡片 | 无需审批；版本默认不生效 |
| 内嵌 Web 界面（侧栏 + 主面板） | 中高 | `sidebar.panellist` + `main` keyed slot；`uiWorkspace.startSession` | 需复刻客户端 lazy-CJS 打包 |
| 界面 ↔ 宿主数据交互 | 高 | 宿主 `ctx.connection.fetch.register` 在 `/api` 下注册精确接口 | 避开未发布的 Typert 生成器 |
| 步骤执行：终端通道 | 高 | `ctx.shell.resolve` + `ctx.shell.execute`（带沙箱/超时/取消） | 确定性最好 |
| 步骤执行：dsh 会话通道 | 高 | `ctx.agents.create` / `followup` / `whenIdle` / `session/event`；或 `ctx.subagents` | 实现时二选一验证 |
| 自愈与 Git 影响分析 | 高 | 插件编排 + 调用 dsh 会话产出结构化诊断 | 质量取决于模型与提示词 |
| 应用市场上架 | 高 | 组合包清单、`engines.dsh`、locale 元信息、插件索引 JSON | 需 npm 包或 `.tgz`/git |
| 外部客户端 bundle 实机加载 | 待验证 | 文档说明格式与共享模块，但无公开构建预设 | 第一优先级 spike |

## 2. 已确认的产品前提

详见 `docs/product-design.md`，要点：

- 定位：dsh 原生试金石（Touchstone）测试插件，面向应用市场“快插快用”；底层 agent 能力全部用 dsh，插件只做业务层。
- 数据：本地随项目走；一个 dsh 工作区 = 一个测试项目，数据放 `.dsh-touchstone/`；不部署服务器，不做用户管理、外部 Agent 管理、知识库与长期记忆（交给 dsh）。
- 首版带 dsh 内嵌界面 + 官方聊天 + 命令。
- 步骤沿用现有业务语言字段，执行通道可选：dsh 终端脚本 或 dsh 会话。
- 所有修改（聊天、自愈、Git）直接生成新版本、不弹审批，但**版本默认不生效**；运行只用生效版本，人工确认后才切换。
- 自愈先诊断“步骤过时 vs 产品 bug”，只对步骤问题生成待启用版本。
- Git 按需自动对比（记录上次同步点，发起/查看/询问时检测新提交并分析影响），不装钩子。

## 3. dsh 插件机制与可复用扩展点

### 3.1 运行环境（调研时）

| 项 | 现状 |
|---|---|
| dsh | `@deepseek-ai/dsh@0.4.0-rc.1`，位于 `<dsh-install>`；dsh 自身用 Node v24.24.0 启动 |
| DSH_HOME | `$DSH_HOME`；Web profile 在 `profiles/web`，bundles = `dsh-base` + `dsh-web-app`，`patchReload: live` |
| 包管理 | 全局 `pnpm 11.7.0` |
| 外部包安装 | `dsh plugin --profile web add ./<目录>` / `.tgz` / npm 包；本质是在 profile 目录转发 pnpm，并把声明了 `dsh.bundle` 的包追加进 `dsh.profile.bundles` |
| 版本门槛 | `engines.dsh` 在安装与启动时检查；不满足会拒绝（支持显式豁免） |

### 3.2 组合包与插件形态

- Cordis 插件：导出 `apply(ctx, config?)`，可声明 `name`、`inject`、`Config`（Schemastery）；注册即副作用，随卸载自动撤销；支持热更新。
- 组合包（bundle）：`package.json` 的 `dsh.bundle.patch` 指向 `cordis.patch.yml`，其中 `insert` 插件行按包名引用本包；同一包可同时声明 `dsh.client` 提供浏览器半侧（内置 `dsh-client-ui-schedule` 即宿主 + 客户端同包）。
- 与宿主共享实例的 dsh 包同时放 `peerDependencies` 与 `devDependencies`；链接安装的 checkout 保留自己的 `node_modules`，运行时优先用宿主已有的 peer。
- 本地快速验证可用 `--patch` overlay 或 profile 的 `cordis.patch.yml`；正式分发用组合包。

### 3.3 宿主侧可用扩展点（与需求对照）

| 需求 | dsh 扩展点 | 证据/说明 |
|---|---|---|
| 业务工具给聊天模型用 | `ctx.tools.register(defineTool({...}))` | 参数 schema 自动进系统提示词；支持 `output.schema`、`render`、`presentationMeta`、`run_in_background` |
| 用户命令 | `ctx.commands.register({ name, description, handler })` | 不经过模型直接执行 |
| 编辑规则/说明 | `ctx.skills.register(...)`（内存技能）或 `systemPrompt.section` | 按需加载，避免占满提示词 |
| 失败分析/影响分析/会话步骤 | `ctx.agents.create()` → `AgentHandle`；`agent.followup(createUserMessage(...))`；`agent.whenIdle()`；订阅 `session/event` | 或 `ctx.subagents` activation（`delivery: 'caller'` 可等结果）；`ctx.agents` 是公开编程面 |
| 终端执行步骤 | `ctx.shell.resolve({ command, workdir, timeoutMs, signal })` → `ctx.shell.execute(spec)` | 返回 `ShellRunResult`（exitCode/stdout/stderr/timedOut/aborted）；走 dsh 沙箱策略 |
| 长任务后台化 | `ctx.jobs.start({ kind, label, owner, run })` | 任务可取消、有统一控制与通知 |
| 工作区目录 | `ctx.workspaces`（WorkspaceRegistry，环境资源含 dir path）；工具调用可从 agent/session 取工作目录（`ctx.workingDirectory`） | 一个工作区对应一个项目数据目录 |
| Git 读取 | 通过 `ctx.shell` 执行只读 git 命令，或 Node 子进程 | 不装钩子、不改仓库 |
| 配置项 | `Config` 用 Schemastery 定义；敏感字段 `role('secret')` | 本插件无外部令牌 |
| 审批（仅版本激活等少数动作） | `ctx.approval` / `tools/pre-execute` | 普通写版本不需要审批 |

### 3.4 官方聊天里的编辑链路

- 模型可调用插件工具：读业务线 → 调 `bizline_apply_steps` 写新版本；插件按 `baseVersion` 做乐观锁，拒绝覆盖。
- 工具卡片：宿主工具可实现 `presentCall`/`presentResult` 与 `presentationMeta`（把回放所需展示数据持久化到 `tool/result` 的 meta）；客户端插件在 keyed slot `tool.call.toolview` 按工具名注册卡片组件（例如步骤 diff）。没有注册时回退通用卡片。
- 客户端侧可调用 `ctx.uiWorkspace.startSession(workspaceId, { prompt, whenDraftExists: 'append' })` 带提示词打开官方聊天；内置 `dsh-client-ui-schedule` 就是这样从面板启动聊天的。可用于业务线详情页“让 AI 修改”按钮。
- 内置 `ask_user_question` 工具、审批（`ctx.approval`）和 plan mode 可直接复用；本产品普通写版本不启用审批，只在“设为生效”等切换动作上要求人工确认。

## 4. 浏览器界面插件与数据通道

### 4.1 客户端插件加载机制

- 包在 `package.json` 声明 `dsh.client: { platform: 'web', inject: [...], external?: [...] }`，并导出 `./client` 构建产物；宿主 `ClientModuleRegistry` 扫描 Loader 条目，把声明变成 `window.__DSH_BOOT__` 入口图，经 `/plugins/...` 提供 bundle。
- 文档明确：浏览器端半侧只挂在“说明符恰为裸包名”的插件行上，客户端脚本是 lazy-CJS factory：

```js
window.__ModuleLoader__.load({
  id: `dsh-touchstone`,
  factory: require => { /* CJS 模块体，末行返回 module.exports */ },
  // 第二个参数可选：样式/资源映射表（内置包的 CSS module 也这样注入）
});
```

- **限制**：`docs/cookbook/adding-a-settings-card.zh.md` 说明生成该产物的 `clientBundle` 预设位于 dsh 仓库 `packages/client/tsdown.client.ts`，**不在任何已发布包里**；仓库外的包需自己复刻构建。可从内置包 `lib/client.js` 反推格式：单文件 IIFE 注册、依赖通过 `require` 从共享模块表取得。
- **共享模块**：基座包含 `react`、`react/jsx-runtime`、`react-dom`、`react-dom/client`、`@tanstack/react-virtual`（由 `dsh-client-ui-react` 提供）；另有 `ui-slots`、`ui-primitives`、`ui-dockkit` 等基座应答。内置 `dsh-client-ui-schedule` 的 bundle 中 `require` 只出现 `react`、`react-dom`、`react/jsx-runtime`、`@deepseek-ai/dsh-client-store`、`@deepseek-ai/dsh-client-ui-primitives/client` 等基座项。外部插件可只用 React 共享模块 + 自己的 DOM/CSS，降低内部包耦合。
- **插件 API**：客户端插件导出 `apply(ctx)` 与 `inject`；通过 `ctx.slots.inject(key, () => ctx.slots.register(...))` 注册组件（effect 随卸载清理）。侧栏 + 主面板方案：`sidebar.panellist`（list，注册 id/label/icon）配合布局的 `main` keyed slot（`key` 与面板 id 相同）即可得到全局页面，参考 `dsh-client-ui-schedule/lib` 与源码 `src/client/index.ts`。
- **工程结论**：外部仓库需自带构建脚本（用 esbuild/rollup 等把 TSX 打成 CJS，再包上 `__ModuleLoader__.load` 外壳，对共享模块设为 external 并在 `dsh.client.external` 声明额外请求）。工作量中等，但完全在插件侧可控；必须做一个最小 spike 实测热更新与样式注入。

### 4.2 界面 ↔ 宿主数据通道

- 推荐使用宿主插件的 **精确 Fetch 路由**：`ctx.connection.fetch.register({ path: '/api/touchstone/...', methods: ['GET','HEAD','POST'], requestBody: 'buffered', fetch })`。路由注册在共享 `/api` 通道下，经过 dsh 的 Origin/Host 信任检查与认证；只有 owner 身份可访问（非 owner 返回 403）。
- 浏览器客户端同源 `fetch('/api/touchstone/...')` 即可，带页面会话 Cookie；无需额外登录或令牌。参考内置包 `dsh-session-log-export`、`dsh-plugin-manager` 的注册方式。
- 备选 Typert Remote（`@Remote` 装饰器）依赖 dsh 仓库的代码生成流水线（生成器未随包发布，Client 侧拒绝没有严格 codec 的 SRC 描述符），对外部插件不友好，不建议首版采用。
- 实时进度（运行状态、任务完成）首版可用短轮询；后续如有需要，再评估 `ctx.connection.fetch` 上的带缓冲 POST + 轮询或 dsh 的 WebSocket 通道（非必需）。

## 5. 步骤执行两通道的可行性

- **终端通道**：插件在后台任务中按步骤调用 `ctx.shell.resolve(...)` 与 `ctx.shell.execute(...)`，`workdir` 指向工作区，传入 `signal` 支持取消；结果含 `exitCode`、`stdout`、`stderr`、`timedOut`、`aborted`。步骤命令可以是仓库内已存在的测试脚本，或由用户在聊天里让 dsh 模型编写/维护的脚本（模型写文件用 dsh 原有文件工具，不属于插件职责）。这种方式最确定、最省 token。
- **会话通道**：插件用 `ctx.agents.create(...)` 创建一个测试执行会话，`agent.followup(createUserMessage({ content: [...] }))` 投递步骤任务，通过 `session/event` 与 `agent.whenIdle()` 等待完成并收集最终文本、工具调用与证据。插件需要让模型输出结构化结论（如 JSON 或特定格式），并做校验。另一种方案是 `ctx.subagents` activation（`delivery: 'caller'` 返回结果 promise）。二者都能拿到持久会话记录用于审计；实现时做一个 spike 比较取消、模型选择、可见性与 token 消耗。
- **会话上下文建议**：每次运行为会话通道步骤复用一个“运行专属会话”，减少重复提示与 token；终端步骤由插件直接执行并把关键输出摘要喂给会话作为后续步骤上下文（可选）。
- **前置条件**：会话通道的网页类测试依赖用户已配置的浏览器/电脑操作能力或 MCP（dsh Web 档含 Windows 电脑操作 CUA 与网页抓取，但 Playwright 之类通常要用户自备 MCP）；插件需要在界面与运行前检查并给出明确提示，不内置浏览器自动化执行器。
- **后台与取消**：整次运行通过 `ctx.jobs.start` 注册后台任务；取消信号同时中止 `ctx.shell` 执行与 `agent.cancel(...)`。运行记录与证据写本地文件。

## 6. 本地数据、自愈与 Git 联动可行性

- **本地存储**：宿主插件运行在 Node 进程，可直接用 `node:fs/promises` 读写工作区下 `.dsh-touchstone/`（或经 dsh 文件服务），采用“每业务线一个文件 + 每版本一个不可变快照文件”的布局，尽量原子写入（临时文件 + rename），对 Git 友好、冲突面小。需注意同一工作区多会话并发写同一文件的互斥（进程内锁 + 乐观锁 `baseVersion`）。
- **自愈与 Git 分析**：都由插件创建一次 dsh 分析会话来产出结构化结果（诊断/受影响业务线/建议步骤），插件负责校验 schema、生成待启用版本和报告；不需要插件自己调模型 API。自愈建议生成新版本但不激活，符合“写入默认不生效、人工确认后生效”的规则。
- **Git 读取**：通过 `ctx.shell.execute` 执行只读 `git rev-parse`、`git log`、`git diff` 等命令；首次初始化同步点，分析完成后前进同步点。检测分支切换/历史改写时提示确认。不安装钩子，符合产品决策。
- **映射挑战**：把代码变更映射到受影响业务线，依赖步骤里的菜单/入口/按钮名与可选的页面映射表；分析质量需要用真实仓库做样本验证，必要时允许界面手工维护映射或让模型在不确定时提问。

## 7. 应用市场上架可行性

- 组合包格式即上架单位：`package.json` 声明 `dsh.bundle.patch`、`engines.dsh`；浏览器半侧声明 `dsh.client` 与 `./client` 导出；`locale/zh.json`、`locale/en.json` 提供 `meta.title` / `meta.description`，可选图标与详细介绍文档。
- 分发方式：npm 发布包、`.tgz` 安装包（`dsh plugin --profile web add ./xxx.tgz`）、git 仓库（需自带自包含构建脚本并在用户授权后运行）；也可托管静态插件索引 `index.json` 供 Web「插件 → 发现」浏览安装（实验性组合包）。
- “快插快用”要求不配置令牌、账号或外部服务：本产品满足；只需用户当前 dsh 已可用模型。若未来上架正式插件市场，需补齐英文资料、图标与兼容版本范围。

## 8. 风险与开放问题

| 风险/问题 | 影响 | 缓解 | 状态 |
|---|---|---|---|
| dsh 为 `0.4.0-rc.1` 预发布 | 插件接口、配置结构可能变化 | `engines.dsh` 锁定版本范围；适配层保持薄；升级前跑回归 | 已识别 |
| 外部客户端 bundle 构建无公开预设 | 内嵌界面首版成本不确定 | 先做最小 spike 验证打包、共享 React、样式、热更新；构建脚本放本仓库 | **未验证（首要）** |
| `ctx.connection.fetch` 等宿主接口对外部包是否按预期可用 | 界面数据通道可能需调整 | spike 中实跑一个 `/api/touchstone/ping` 路由 + 浏览器调用 | 未验证 |
| `ctx.agents.create` 与 `ctx.subagents` 的选择 | 会话通道实现的复杂度与成本 | spike 比较取消、结果收集、模型继承、会话可见性 | 未验证 |
| 外部组合包 `dsh plugin add ./` 安装与热更新 | 上架/本地开发链路 | 先安装骨架并 `--dump-config` 验证层出现 | 未验证 |
| 网页类测试依赖用户浏览器/MCP 能力 | 开箱体验与通过率 | 运行前能力检查、文档说明、给出配置引导 | 已识别 |
| 自愈与 Git 分析质量 | 建议不准会干扰用户 | 只产出待启用版本、不自动生效；保留证据与理由；可忽略回滚 | 设计已缓解 |
| 多会话并发写本地数据 | 数据竞争 | 原子写 + 乐观锁 + 版本不可变 | 设计已覆盖 |
| 多进程/多人同时使用同一工作区 | 冲突 | 文件按业务线拆分、版本留快照；冲突交给 Git 与人工 | 已识别 |
| 市场审核/命名与合规 | 上架延迟 | 提前准备中英文元信息、许可、隐私说明（无服务器、数据本地） | 后续阶段 |

## 9. 必须先做的验证实验（spike 清单）

1. **外部组合包安装**：用最小宿主插件 + `dsh plugin --profile web add ./`，确认启动日志、`--dump-config` 出现 `# == dsh-touchstone` 层、热更新生效。
2. **外部客户端界面**：自写 esbuild 打包脚本产出 lazy-CJS `lib/client.js`，声明 `dsh.client`，在 dsh Web 注册 `sidebar.panellist` 图标 + `main` 页面，验证共享 React、样式注入、热更新与版本刷新行为。
3. **界面数据通道**：宿主注册 `/api/touchstone/ping`，浏览器界面调用成功且非 owner 被拒。
4. **聊天工具与卡片**：注册一个测试工具，在官方聊天调用，验证 `tool.call.toolview` 自定义卡片与 `presentationMeta` 回放。
5. **执行通道**：`ctx.shell` 跑脚本并取消；`ctx.agents.create` 起会话执行自然语言步骤并收集结构化结果；确定选型。
6. **从面板启动聊天**：客户端调用 `ctx.uiWorkspace.startSession(..., { prompt })` 打开官方聊天并带上下文。
7. **本地文件与 Git**：验证工作区路径解析（工具上下文与 HTTP 请求携带 workspaceId）以及只读 git 命令执行。

## 10. 建议阶段计划

1. **阶段 0：技术验证（spike）**——完成第 9 节 1~6 项，产出最小可运行原型与结论；若客户端打包受阻，先交付宿主侧 + 官方聊天 + 命令版本（纯对话形态）作为兜底。
2. **阶段 1：业务主线 MVP**——本地数据与版本模型、业务线/步骤 CRUD、官方聊天工具与编辑规则、终端/会话两种执行通道、运行记录与报告、自愈建议、Git 按需对比、内嵌界面（看板/详情/运行记录/待启用版本/Git 状态）。
3. **阶段 2：上架准备**——构建与打包脚本、中英文元信息与图标、`engines.dsh` 兼容测试、.tgz/npm 产物、安装文档与示例工作区。
4. **阶段 3：增强**——报告导出、模板/导入、页面映射辅助、更多分析指标；按用户反馈迭代。

## 11. 参考证据索引（本机）

- 架构与扩展点：`node_modules/@deepseek-ai/dsh/docs/architecture.zh.md`、`docs/cookbook/extension-cookbook.zh.md`、`docs/cookbook/adding-a-tool.zh.md`
- 插件开发与打包：`docs/user/develop/basic/{index,tool,config,publish}.zh.md`、`docs/cookbook/adding-a-package.zh.md`
- 客户端界面与构建限制：`docs/subsystems/{client-modules,slots,conversation}.zh.md`、`docs/cookbook/adding-a-settings-card.zh.md`、`@deepseek-ai/dsh-client-modules/README.zh.md`、`@deepseek-ai/dsh-client-ui-sidebar/README.zh.md`、`@deepseek-ai/dsh-client-ui-tool/README.zh.md`、`@deepseek-ai/dsh-client-ui-schedule/{README.zh.md,src/client/index.ts,lib/client.js}`、`@deepseek-ai/dsh-client-ui-react/README.zh.md`、`@deepseek-ai/dsh-client-ui-workspace/README.zh.md`
- 数据通道：`@deepseek-ai/dsh-client-connection/{README.zh.md,src/rpc-host.ts,src/rpc.ts}`、`@deepseek-ai/dsh-host-webserver/README.zh.md`、`@deepseek-ai/dsh-session-log-export/src/index.ts`
- 执行与任务：`docs/subsystems/{core,shell,jobs,approval,tools}.zh.md`、`@deepseek-ai/dsh-shell/README.zh.md`、`@deepseek-ai/dsh-tool-ask-user/README.zh.md`
- 上架与索引：`docs/user/guide/plugin-market.zh.md`、`@deepseek-ai/dsh/docs/user/develop/basic/publish.zh.md`

