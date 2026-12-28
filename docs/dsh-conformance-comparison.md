# dsh-touchstone 规范符合性与 GitHub 主流 dsh 插件架构对比分析报告

- 评估对象：`D:/github/dsh-touchstone`（dsh-touchstone 0.1.0，工作树无提交）
- 评估基准：本机安装的 DeepSeek Harness（dsh）**0.4.0-rc.1**（`node_modules/@deepseek-ai/dsh/package.json`），规范取自随包文档 `docs/user/develop/**`、`docs/subsystems/**`、`docs/cookbook/**`、`docs/architecture.zh.md` 及已安装官方包的 `.d.ts` 与实现
- 主流样本：dsh-market 目录快照（`~/.dsh/dsh-market/catalog-served/v1/92740845580e564c.json`，2026-12-27，共 17,893 个插件）中按下载量与 Star 选取的 17 个头部插件；逐个下载 npm tarball 到独立临时目录做**只读静态审查**（仅读 `package.json`、补丁与打包产物，未执行其代码）
- 方法说明：本次为静态代码/清单/类型对照分析，未启动 dsh 实例做端到端运行验证；运行时行为判断均以 dsh 0.4.0-rc.1 源码与文档为准

---

## 0. 结论速览

**总体判断：结构上符合 dsh 插件规范（可安装、可挂载、核心扩展点使用官方 API），但“规范融入度”与“安全/工程成熟度”明显低于 GitHub 主流头部插件；整体属于“把旧平台整体搬进一个单体插件”的形态，而非 dsh 生态主流的“声明式、组合式、按 seam 接入”的形态。**

| 维度 | 判定 | 一句话结论 |
| --- | --- | --- |
| 组合包/清单（bundle、engines、client、locale） | 基本符合 | `dsh.bundle.patch`、`engines.dsh`、`dsh.client`、`./client` 导出齐全且与 0.4.0-rc.1 匹配；但 `dsh.client.inject` 依赖边不完整、无 `license`/`prepare`、`pnpm-workspace.yaml` 有未填占位符 |
| Cordis 插件模型与生命周期 | 部分符合 | `apply`/`inject`/`ctx.effect` 用法正确；但模块级全局状态（运行表、锁、同步标记）不受 fiber 生命周期管理，HMR/卸载有残留风险 |
| 配置（Config schema） | 不符合 | 未导出 Schemastery `Config`，大量可调参数硬编码，`project.json` 设置不可编辑且含死字段 |
| 面向模型能力（tools/commands/skills/prompt） | 部分符合 | commands/skills/systemPrompt/toolview 用法符合规范；但工具自研 `defineTool`、无参数校验、错误未遵循 `HarnessError`，20 个工具全局常驻、未做渐进披露 |
| Web/Client 集成 | 部分符合 | `slots.inject/register`、`sidebar.panellist`/`main`/`tool.call.toolview` 均符合约定；但缺插件配置页、UI 文案硬编码、CSS 全局注入 |
| 安全与权限（sandbox/approval/credentials） | **不符合（红线）** | 插件自建会话强制 `danger-full-access` + 永不审批；终端步骤直调 `ctx.shell` 绕过审批与工具策略；git 用 `child_process` 直连；账号密码明文进模型提示词与会话日志，且明文落在工作区未被 `.gitignore` 保护 |
| 数据与一致性 | 部分符合 | 工作区 `.dsh-touchstone/` 本地 JSON + 原子写，契合“随 Git 共享”的产品定位；但锁仅进程内、重启后 running 状态不收敛、菜单同步直接改写生效版本文件破坏“版本不可变”承诺 |
| 工程与生态（测试/类型/类型化/发布） | 不符合 | 纯 JS 无类型、无任何单测/类型检查/lint/CI、无 LICENSE；README 与实现数量对不上（13 工具 vs 20，3 命令 vs 5） |

### Top 发现（按严重度）

| 级别 | 发现 | 位置 |
| --- | --- | --- |
| P0 | 自建运行会话被强制设为 `danger-full-access`、审批策略 `never`；`permissionPresets` 不可用时的回退直接 `session.append` 原始事件，绕过权威 setter | `src/analysis.js:32-41,72` |
| P0 | 菜单同步把账号**明文密码**拼进提示词发给模型，并进入持久化会话日志；密码以明文存于工作区 `.dsh-touchstone/secrets.local.json`，未使用 `ctx.credentials`，也没有任何代码在工作区写 `.gitignore`（只有旧数据迁移脚本会写） | `src/analysis.js:299-305`、`src/menu-sync.js:196-198`、`src/config-store.js:92-101` |
| P1 | 自研 `defineTool` 仅拼装 JSON Schema，不校验入参；失败返回 `{ok:false}` 或抛普通 Error，未遵循官方 `defineTool` + `ToolArgsError`/`HarnessError` 约定 | `src/tools.js:47-64,494` |
| P1 | 执行面绕过 dsh seam：终端步骤直调 `ctx.shell.execute`（无审批/工具流水线/显式 `sandboxPolicy`）、git 用 `node:child_process.execFile`、菜单同步用全局 `fetch`、浏览器用 `createRequire` 加载工作区 Playwright | `src/runner.js:300-305`、`src/git.js:1-20`、`src/menu-sync.js:182-184`、`src/action-executor.js:18-31` |
| P1 | 无插件 `Config`（Schemastery）：超时/上限/自动同步间隔/截断长度全部硬编码；`project.json.settings` 的 `runConcurrency`、`maxHealPerRun` 未真正生效，`updateProjectSettings` 无任何调用入口 | `package.json:28-40`、`src/runner.js:304,461`、`src/api.js:149`、`src/store.js:63-67,79` |
| P1 | 插件清单/发布不规范：`dsh.client.inject` 漏了 `dsh-client-ui-slots`、`dsh-client-ui-workspace`、`dsh-api-workspace-controller`；无 `license`、无 `prepare`；`pnpm-workspace.yaml` 的 `allowBuilds` 是字面量 `set this to true or false`；`peerDependencies` 只写了实际未 import 的 cordis | `package.json:13-46`、`pnpm-workspace.yaml:1-2` |
| P1 | 菜单同步直接读写生效版本文件 `vN.json` 并回写 `page_path`，绕过“所有修改只生成待启用版本、历史不可变”的核心设计 | `src/menu-sync.js:320-329` |
| P2 | 无测试/类型/CI；`README.md` 写“13 个工具”“3 个命令”“src/index.ts”，实现为 20 个工具、5 个命令、纯 JS；`docs/config-center-gap-and-design.md` 已过期 | `README.md:18`、`cordis.patch.yml:3`、`src/constants.js:3-24`、`src/index.js:61-173` |
| P2 | `jobs.start` 未传 `owner`（无主 job，不随会话清理、无完成通知）；运行互斥 `workspaceActiveRun` 仅进程内，重启后遗留 `running` 记录无收敛逻辑 | `src/runner.js:18-19,225-246` |
| P2 | 系统提示词常驻导语与 `touchstone-bizline-editing` 技能内容重叠；官方工具文档明确“新增使用指引不被鼓励，工具应在 schema 中描述自己” | `src/constants.js:26-69`、`src/index.js:37-58` |

---

## 1. 评估基准与方法

### 1.1 规范来源（dsh 0.4.0-rc.1）

| 来源 | 内容 |
| --- | --- |
| `docs/user/develop/basic/index.zh.md` / `config.zh.md` / `tool.zh.md` / `publish.zh.md` | 插件形态（apply/inject/effect）、Schemastery `Config`、`defineTool`、bundle/profile 两类 manifest、`engines.dsh`、peerDep 规则、git 安装的 `prepare` 要求 |
| `docs/user/develop/framework/index.zh.md` / `service.zh.md` | Fiber 状态机、自动清理、嵌套上下文、dispose、HMR、服务隔离 |
| `docs/cookbook/adding-a-tool.zh.md` | 工具约定：入参校验、规范值、`exec.signal`、`HarnessError`、后台 job `owner`、`tools/pre-execute`/`guard`、`presentationMeta`、`tool.call.toolview`、UI 卡片规则 |
| `docs/subsystems/tools.zh.md` | 工具注册表、作用域与根注册表、条件注册 `{ when }`（见 upgrade-guide `conditional-tools`） |
| `docs/subsystems/commands.zh.md` / `skills.zh.md` / `system-prompt.zh.md` | 命令 `CommandDefinition`/`CommandResult`、`SkillRegistration`、`systemPrompt.section()` |
| `docs/subsystems/client-modules.zh.md` / `slots.zh.md` / `client-resources.zh.md` | `dsh.client` 扫描规则（按 Loader entry name 对账、entry id = 包名）、`window.__DSH_BOOT__`、slots 声明与注入生命周期 |
| `docs/subsystems/web-server.zh.md` / `docs/subsystems/storage.zh.md` / `dsh-credentials` README | 路由注册与 `auth` 默认值、`connection.fetch.register`（owner-only 精确路由）、存储后端、凭据 seam |
| `docs/subsystems/jobs.zh.md` | `JobSpec`/`JobHandle`/`JobHooks`、`owner` 语义 |
| `docs/subsystems/system-prompt.zh.md`、`dsh-client-ui-*` `.d.ts`、`dsh-client-connection/lib/index.js`、`dsh-permission-presets/lib/index.js`、`dsh-shell/lib/types/types.d.ts`、`dsh-agent/lib/types/*.d.ts` | 逐个核对实际 API 签名与行为 |

### 1.2 主流插件样本与数据口径

- 市场快照共 **17,893** 个插件（2026-12-27）。能力标记口径为目录的 `capabilities` 字段（shell/fs-read/fs-write/network/env/llm/credentials/subagent/host-runtime/dynamic-code）。
- 全量分布：`fs-read` 12,216、`fs-write` 10,072、`env` 10,006、`network` 9,981、`shell` 6,345、`credentials` 1,606、`llm` 1,571、`dynamic-code` 924、`host-runtime` 643、`subagent` 316。
- 下载量 Top 100 分布：`fs-read` 78、`network` 77、`fs-write` 73、`env` 74、`shell` 57、`credentials` 21、`llm` 15、`host-runtime` 15、`dynamic-code` 13、`subagent` 6。
- 注意：目录的 `stars` 是仓库级 Star（大量为 monorepo，如 OpenViking 44k、archify 114k），**不代表单插件热度**；本报告以 `downloads` 作为主要流行度依据，并用 Star 辅助挑选。
- 样本 17 个：`dshmarket`（本地已装，另查源码结构）、`billion-context`、`dsh-context`、`dsh-mobile-plugin`、`dsh-windows-mcp`、`dsh-pet`、`dsh-plugin-wallpaper-engine`、`dsh-better-sidebar`、`dsh-ops`、`@nanmicoder/dsh-agent-teams`、`@xmanrui/dsh-im`、`cc-safety-net`、`@openviking/dsh-memory-plugin`、`dsh-remote`、`@liustack/modlens`、`@michengai/dsh-skills-manager`、`dsh-whale-widget`、`@linxin666/dsh-web-all`（后两个作为扩展形态样本）。
- 样本清单特征统计（17 个 tarball）：`dsh.bundle` 17/17；`dsh.client` 14/17；`engines.dsh` 9/17（其余按 `peerDependencies` 声明 dsh 范围，符合 publish 文档规则）；`immediately: true` 4/17。

### 1.3 分析限制

- 未运行 dsh-touchstone 做端到端功能回归；文中的违规判定均为“代码/清单与官方文档/类型对照”可直接成立的事实。
- 主流插件的打包产物经过压缩，个别内部细节以 `package.json`、`cordis.patch.yml`、README 与可读的入口代码为准，已在文中标注证据类型。

---

## 2. dsh 插件规范基线清单

| 编号 | 规范要求 | 出处 | 关键判据 |
| --- | --- | --- | --- |
| S1 | 组合包在 `package.json` 声明 `dsh.bundle.patch`，patch 用 `insert` 挂载插件行，`name` 为 Node 可解析的包名 | basic/publish | `dsh plugin add` 后自动激活层 |
| S2 | 用 `engines.dsh` SemVer 声明兼容范围；未声明时按 `@deepseek-ai/dsh*` peer 范围检查 | basic/publish | 不兼容会拒绝安装/启动 |
| S3 | 浏览器半侧：`dsh.client({platform:'web', inject?, immediately?})` + `exports["./client"]` 导出构建产物 | client-modules | host 扫描 Loader entry **name** 与包名对账，按 `window.__ModuleLoader__.load({id,factory})` 加载 |
| S4 | 共享实例的 dsh 包放 `peerDependencies`（+ `devDependencies` 供类型检查）；第三方依赖放 `dependencies` | basic/publish | linked 安装保留自身 node_modules |
| S5 | 插件是导出 `apply(ctx, config)` 的模块；`inject` 声明必需服务；注册一律可逆，自定义资源用 `ctx.effect` | framework/index | 卸载/依赖消失自动清理 |
| S6 | 可调参数必须是 `Config`（Schemastery schema），默认值写进 schema；配置变更触发 HMR 热替换 | basic/config | “能否在 cordis.yml 中改值而不改代码” |
| S7 | 工具用 `@deepseek-ai/dsh-tools` 的 `defineTool`：入参校验、规范 JSON 输出、`exec.signal`、`HarnessError` 子类、`output.render`/`presentationMeta` | cookbook/adding-a-tool | 原始 JSON Schema 工具需自己校验入参 |
| S8 | 后台工作走 `ctx.jobs.start({kind,label,owner,run})`；`owner` 为创建者会话 id，owner 销毁会取消并等待 job | cookbook/adding-a-tool、jobs | 无 owner 则成为对任意调用方开放的无主 job |
| S9 | 用户命令 `commands.register(CommandDefinition)`，返回 `{kind:'success'|'error', text}`；可选 `definitionId`/`input.hint` | subsystems/commands | 无模型轮次直接分派 |
| S10 | 技能 `ctx.skills.register(SkillRegistration)`，`invocation` 控制模型/用户可见性 | subsystems/skills | 省略 `invocation` 默认两者可见 |
| S11 | 系统提示词通过 `systemPrompt.section({name,order,text,interpolate})` 贡献；工具使用指引优先放工具定义 `guidance`，官方不鼓励新增常驻指引 | subsystems/system-prompt、adding-a-tool | 段按 order 升序拼接 |
| S12 | Web UI 只用 `ctx.slots.inject(key, () => ctx.slots.register(...))` 注册到已声明 slot；`sidebar.panellist` 提供 `id/order/label`，同 id 寻址 `main` keyed slot | subsystems/slots、sidebar README | 注册/声明走 Cordis effect |
| S13 | Host 路由二选一：`webServer.register(route)`（默认 `auth: 'required'`，可配 `auth`）或 `connection.fetch.register`（`/api` 下精确路由，仅 owner peer 可达，调用方 scope 自动回收） | subsystems/web-server、dsh-client-connection 源码 | 不得绕过来源与凭据检查 |
| S14 | 机密值走 `ctx.credentials`（按插件 id 的凭据记录、引用名解析），不把机密写进配置或明文共享文件 | dsh-credentials README | 凭据与配置绝缘 |
| S15 | 执行能力走 seam：`ctx.fs`、`ctx.subprocess`、`ctx.shell`（带 `sandboxPolicy`）、`ctx.web`；工具执行经 `tools/pre-execute`→`execute`→`post-execute`，审批与沙箱策略由会话/工具流水线拥有 | architecture、capability-seams、dsh-shell types | 插件不应自行提权或绕过审批 |
| S16 | 模型可见即已记录；会话产物/上下文变更通过会话事件/投影表达，持久数据用 `ctx.storage` 或约定数据目录 | architecture、storage、plugin-market | 会话日志是模型上下文唯一来源 |
| S17 | 分发形态：npm 预构建产物或 tarball 可直接安装；git 安装需 `prepare` 脚本；UI 文案/徽标/多语言按 `locale/*.json`（`meta.title/description/detail`）提供市场元信息 | basic/publish、plugin-market | `dsh plugin add` 无需用户授权构建脚本 |

---

## 3. dsh-touchstone 现状架构

```
宿主侧（lib/index.js，esbuild 打为单文件 ESM，仅 external @deepseek-ai/*）
  apply(ctx)
   ├─ ctx.tools.register × 20（touchstone_*，全局根注册表）
   ├─ ctx.inject(['connection']) → connection.fetch.register × 40（/api/touchstone/* 精确路由）
   ├─ ctx.inject(['skills'])     → skills.register × 1（touchstone-bizline-editing）
   ├─ ctx.inject(['systemPrompt'])→ systemPrompt.section（order 850，常驻导语）
   └─ ctx.inject(['commands'])   → commands.register × 5（status/activate/sync/config/menu-sync）
运行时依赖的服务（全部 ctx.get 动态取用，无类型、无 inject 声明）：
  agents / workingDirectory / workspaceRegistry / permissionPresets / jobs / shell / connection
业务模块（模块级单例 + 内存 Map 状态）：
  store.js（.dsh-touchstone JSON 存储 + 进程内锁）
  config-store.js（环境/账号/素材/域/规则 + secrets.local.json 明文密码）
  runner.js（activeRuns/workspaceActiveRun Map，步骤执行、报告、自愈）
  analysis.js（agents.create 新会话 + followup + session/event 抓回复）
  git.js（child_process.execFile git）
  menu-sync.js（agents 会话登录取 token + 全局 fetch 抓菜单）
  action-dsl.js / action-executor.js / script-cache.js（Playwright 动作 DSL 与回放缓存）

浏览器侧（lib/client.js，window.__ModuleLoader__.load 工厂包装 + 注入 <style>）
  apply(ctx) inject ['slots','uiWorkspace','workspaces']
   ├─ sidebar.panellist（id=touchstone, order=50）
   ├─ main（key=touchstone）→ TouchstoneApp（业务线/待启用/运行/配置 四页签）
   └─ tool.call.toolview（20 个 wire 工具名）→ ToolCard
  数据全部经 fetch 调 /api/touchstone/*

存储：<workspace>/.dsh-touchstone/
  project.json / sync.json / bizlines/*.json / versions/<id>/vN.json / runs/<id>/…
  config/{environments,accounts,materials,domains,rules}.json / menus.json / secrets.local.json
```

关键规模：宿主 8 个业务模块约 3,600 行 JS；客户端 `index.jsx` 1,286 行、`config.jsx` 558 行、`style.css` 629 行；工具 20 个（`src/constants.js:3-24`、`src/tools.js:80-494`）；命令 5 个（`src/index.js:61-173`）；技能 1 个；路由 40 条（`src/api.js:228-509`）。

---

## 4. 逐项合规评估

判定口径：**符合**＝与官方文档/类型一致且无重要偏差；**部分符合**＝能工作但缺项或有风险；**不符合**＝与规范要求明确冲突或缺失。

### 4.1 总表

| 规范项 | 判定 | 现状与证据 | 说明 |
| --- | --- | --- | --- |
| S1 bundle patch | 符合 | `package.json:28-31` 声明 `dsh.bundle.patch`；`cordis.patch.yml:5-7` `insert` 一行，`name: dsh-touchstone` 与包名一致，包未发布但本地 `link:` 安装可用 | `id: touchstone` 与包名不同：运行时 `name` 才解析包、客户端按 entry name 对账，不影响加载；但社区商城预检会比对 entry id（见 `dsh-pet` 补丁注释），若上架建议改为 `dsh-touchstone`（反例：`billion-context` 用 `bili-native`，非硬性运行时约束） |
| S2 engines.dsh | 符合 | `package.json:25-27` `>=0.4.0-rc.1 <0.5.0`，与本机 0.4.0-rc.1 匹配；缺 `engines.node` | 建议补 `engines.node` |
| S3 dsh.client / `./client` | 部分符合 | `package.json:32-39` 有 `platform: web` 与 `inject`；`exports["./client"]` 指向 `lib/client.js`；`scripts/build.mjs:42` 手工复刻官方 `window.__ModuleLoader__.load({id,factory})` 包装，实测与官方产物结构一致；依赖 `react`、`react/jsx-runtime` 与官方 bundle 相同 | `dsh.client.inject` 只列了 `ui-layout`、`ui-sidebar`、`ui-tool`，但客户端 `inject = ['slots','uiWorkspace','workspaces']`（`src/client/index.jsx:1254`）实际来自 `@deepseek-ai/dsh-client-ui-slots`、`dsh-client-ui-workspace`、`dsh-api-workspace-controller`，三条依赖边缺失；主流插件均完整声明（见 5.4） |
| S4 peer/devDeps | 部分符合 | `package.json:41-43` 只有 `@deepseek-ai/cordis ~4.3.0`，且源码并未 import 它；运行时所有 dsh 服务均通过字符串 `ctx.get`/`ctx.inject` 动态取用，无类型依赖 | 若改为 TS 或引入 `defineTool`/`createUserMessage` 等官方包，须按 publish 文档同时补 `peerDependencies` + `devDependencies`；当前 cordis peer 属“声明了但未使用” |
| S5 apply/inject/effect | 部分符合 | `src/index.js:14-58` 顶层 `apply(ctx)`、`inject=['tools']`，可选依赖用 `ctx.inject([...])`，`skills/systemPrompt/commands` 都包在 `scoped.effect(() => register(...))` 里正确回卷 | 业务状态不受 fiber 管理：`src/runner.js:18-19` 的 `activeRuns`/`workspaceActiveRun`、`src/store.js:6` 的进程内锁表、`src/git.js:13` 的 `syncRunning`、`src/api.js:19` 的 `lastAutoGit` 均为模块级 Map，插件卸载/HMR 后不清理，正在运行的任务失去控制（无法取消）也无法恢复；`src/api.js:510-531` 忽略 `registerApiRoutes` 返回的 disposer（虽因 `connection.fetch.register` 内部绑定调用方 ctx 的 effect 而仍能回收，但与官方 `ctx.effect(() => fetch.register(...))` 写法不一致） |
| S6 Config schema | 不符合 | 无 `export const Config`，`apply` 无第二参数；`cordis.patch.yml:5-7` 无 `config` 块，因此部署方无法通过 `cordis.yml` 调整任何行为。硬编码示例：`src/runner.js:304`（300000ms）、`src/tools.js:323`（30000/600000 夹逼）、`src/api.js:149`（30s 自动 Git 同步冷却）、`src/menu-sync.js:182`（30s 登录超时）、`src/action-executor.js:50-53,129,213,231,249`（启动/动作超时与 4000 字符截断）、`src/git.js:14,19`（15s 超时、8MB buffer）| `project.json.settings`（`src/store.js:63-67`）只是工作区数据而非 Cordis 配置：`runConcurrency` 全仓未被读取、`maxHealPerRun` 仅判 `>0`、`updateProjectSettings`（`src/store.js:79`）无任何 API/UI/工具入口，用户实际上改不了这些“设置” |
| S7 工具定义约定 | 不符合 | `src/tools.js:47-64` 自研同名 `defineTool` 只是把 `properties/required` 组装为 JSON Schema（`additionalProperties:false`），无入参校验逻辑；`execute` 内直接用 `args.xxx`，缺失/类型错误不在 schema 层拦截；失败分支 `return {ok:false, error}` 或抛 `StoreError`/`RunnerError`（普通 Error），未继承 `HarnessError`，无稳定 `error.code` 进入 dsh 结果；`output.schema` 统一 `{type:'object'}` 宽 schema；`execute(args, exec)` 用了 `exec.agent`/`exec.signal`（正确）但未用 `exec.token` | 官方 cookbook 明确：直接注册原始 JSON Schema 的工具**自行负责输入校验**；预期失败应抛带稳定 code 的 `HarnessError` 子类；应使用 `@deepseek-ai/dsh-tools` 的 `defineTool` 获得校验与类型推导。另：`presentationMeta: (_args, value) => value`（`src/tools.js:62`）把整个规范值写入卡片元数据，可用但偏重 |
| S8 后台 job | 部分符合 | `src/runner.js:225-246` 调用 `jobs.start({kind,label,description,run})` 形态与 `JobSpec` 一致，`run` 返回 `{cancel, done}`、`job.updateProgress` 均合法 | 未传 `owner: exec.agent`，job 成为**无主 job**：不随会话销毁清理、不会触发 `dsh-tool-jobs` 的完成通知与模型侧 `job_*` 控制；`owner` 缺失时（UI 触发场景没有 agent）可接受，但聊天工具触发的运行应带 owner |
| S9 命令 | 符合 | `src/index.js:61-173` 5 个命令均使用 `definitionId`/`name`/`description`/`input.hint`/`handler(invocation)`，返回 `{kind:'success'|'error', text}`；使用 `invocation.agent`、`rawInput`、`signal` | 无问题；仅 README 少写了 2 个命令 |
| S10 技能 | 符合 | `src/index.js:37-47` `skills.register({name,description,whenToUse,content,invocation:{modelInvocable:true,userInvocable:true}})` 与 `SkillRegistration` 契约一致 | 无问题 |
| S11 系统提示词 | 部分符合 | `src/index.js:49-58` `systemPrompt.section({name:'touchstone:guide', order:850, text, interpolate:false})` 签名/语义正确（`interpolate:false` 正确避免 `{{}}` 误插值） | 与技能正文重复（`src/constants.js:26-69`）；官方 `adding-a-tool` 明确“新增使用指引不被鼓励；工具在自身的 schema 中描述自己”，应优先把路由/规则写进工具 `description`/`guidance`，常驻导语压缩到一两句 |
| S12 client slots | 符合 | `src/client/index.jsx:1256-1284`：`slots.inject('sidebar.panellist')` 注册 `{id,order,label}` + 图标组件、`slots.inject('main')` 注册 `{key: PANEL_ID}` 主面板、`slots.inject('tool.call.toolview')` 按 wire 工具名注册卡片，全部命中官方 slot 契约（sidebar README：list + 同 id 寻址 `main` keyed；ui-tool README：按 wire tool name 注册） | `props.block.argsRaw/content/phase` 的读取与 `ToolCallOwnerProps` 一致；缺 `sidebar.right.pane.tab` 等更细粒度面板属产品取舍 |
| S13 Host 路由 | 部分符合 | `src/api.js:510-531` 用 `connection.fetch.register({path:'/api/touchstone/...', methods, requestBody:'buffered', fetch})`；经核对 `assertFetchRoute`（要求 `/api` 下绝对路径、非空且不重复 methods）与 owner-only 策略，路径合法且天然带来源/凭据校验；40 条路由均为 `/api/touchstone/*` | 未对请求体做任何 schema 校验（`body(request)` 直接 `request.json()` 后取 `data.xxx`，`src/api.js:36-41`）；`requestBody:'buffered'` 受 JSON 上限约束，整条业务线步骤（含 `data_meta` 等）较大时可能触顶，可改 `streaming` 或迁移到 `webServer.register` 并显式 `auth:'required'`；错误响应为自定义 `{ok:false,error:{code,message}}`（与 dsh Remote 信封不同，但该通道本就允许自定义） |
| S14 凭据 | **不符合** | 账号密码存 `secrets.local.json` 明文 JSON（`src/config-store.js:92-101`），`chmod 0o600` 在 Windows 无效果（注释已承认）；未用 `ctx.credentials`；更严重：`buildMenuLoginPrompt` 把明文密码写进提示词（`src/analysis.js:299-305`，调用处 `src/menu-sync.js:196-198`），由 `createRunSession` → `agent.followup` 进入持久化会话日志并发送给模型提供方；`src/config-store.js` 与整个 `src/` 没有任何写 `.gitignore` 的代码，只有 `scripts/migrate_legacy_touchstone.py:396-403`（旧数据一次性迁移）会忽略 `secrets.local.json` 与 `materials/`，新工作区直接 `git add .` 会把密码和素材二进制提交 | 对照：头部样本中 21/100 使用 `credentials` seam（dsh-pet、dsh-im、whale-widget、mobile、remote、skills-manager 等），且市场能力标签 `credentials` 有独立语义 |
| S15 执行/审批/沙箱 | **不符合** | ① `src/analysis.js:32-41` 自建运行会话强制 `permissionPresets.set(session,'danger-full-access')`，失败回退直接 `session.append('permission/preset'|'sandbox/mode'|'approval/policy', …)`，绕过 `dsh-sandbox-policy`/`dsh-user-approval` 的权威 setter；`createRunSession`（`src/analysis.js:63-80`）对**聊天工具触发和自动 Git 同步触发**的会话同样提权，用户既未确认也无从关闭 ② `src/runner.js:300-305` 终端通道直接 `ctx.shell.execute(shell.resolve({command, workdir, timeoutMs, signal}))`，未走 `tools/pre-execute`/审批，也未传会话的 `sandboxPolicy`，步骤里的 `exec.command` 由模型/聊天写入后即可执行 ③ `src/git.js:1-20` 用 `node:child_process.execFile('git', …)` 直连宿主 ④ `src/menu-sync.js:182-184` 用全局 `fetch` 直连外部站点 ⑤ `src/action-executor.js:18-31` 用 `createRequire(workspaceDir)` 直接加载工作区 Playwright 并驱动系统浏览器 | 对照：官方要求文件用 `ctx.fs`、进程用 `ctx.subprocess`、shell 用 `ctx.shell`+`sandboxPolicy`、网络用 `ctx.web`，并遵守工具流水线与审批；主流插件即使声明 `shell`/`fs-*` 能力也在 README/补丁中说明用途（如 `dsh-windows-mcp` 默认禁用桥接行防止启动阻塞、`cc-safety-net` 用 `tools.guard` 做单调拒绝） |
| S16 数据/会话 | 部分符合 | 工作区本地数据 + 原子写 + 进程内串行锁（`src/store.js:6-49`），符合“随 Git 共享”的定位；运行会话用 `agents.create({meta:{cwd}, agentOptions})` + `agent.followup/whenIdle/cancel` 均为公开 API（`src/analysis.js:63-112`），并 `workspace.attachSession` 归属工作区（`src/analysis.js:44-58`） | 打断点：`src/menu-sync.js:320-329` 在匹配菜单后直接改写 `versions/<id>/vN.json` 生效版本并写入 `page_path`，不生成待启用版本，违背 README/产品规则“所有修改只生成待启用版本、历史不可变”；`src/store.js:63-67` 的 `project.version` 无迁移逻辑；重启后 `runs/*.json` 中 `status:'running'` 不会收敛（无恢复逻辑，`activeRunId` 返回 null 但记录仍显示运行中）；进程内锁无法防两个 dsh 实例/进程并发写同一工作区 |
| S17 分发/工程 | 不符合 | `package.json` 无 `license`、无 `prepare`、无 `engines.node`、无 `types`；`pnpm-workspace.yaml:1-2` 的 `allowBuilds.esbuild` 值为字面量 `set this to true or false`（不是布尔值，pnpm 10 要求 `true/false`）；仓库无任何测试文件、无 lint/typecheck 脚本、无 CI；`files` 把 `src/` 与 `docs/` 一并发布；README 与实现数量不一致（`README.md:18` “13 个工具”“3 个命令”，实际 20/5）；`cordis.patch.yml:3` 注释仍写 `src/index.ts`；`docs/config-center-gap-and-design.md` 仍称“13 个工具、无配置中心” | 典型 git 安装路径（`dsh plugin add github:you/repo`）依赖 `prepare` 生成 `lib/`，否则加载失败（publish 文档）；当前 `lib/` 未提交（工作树无 commit），一旦以 git 安装即不可用 |

### 4.2 重点问题详解

#### A. 权限提升与审批/沙箱绕过（P0）

- **事实**：`applyFullAccessPermission`（`src/analysis.js:32-41`）在每次运行创建会话后立即把预设切到 `danger-full-access`，审批策略设为 `never`；`createRunSession`（`src/analysis.js:63-80`）被 `runAnalysisPrompt`（自愈/Git/菜单匹配/登录）和 `executeRun`（步骤执行）共用，且 `touchstone_run_start`、`touchstone_git_sync`、`/touchstone-sync`、`/touchstone-menu-sync`、界面按钮乃至 `/api/touchstone/overview` 的自动 Git 同步（`src/api.js:148-153`）都会间接触发。
- **后果**：用户在 dsh 里设置的“工作区只读/写入审批”对试金石的运行完全失效；步骤命令、菜单同步的浏览器登录、模型生成的 Playwright 代码均在无审批、无沙箱约束下执行。回退分支直接 `session.append('permission/preset', …)` 不是 `permissionPresets.set` 的等价物：官方实现通过 `setSandboxMode`/`setApprovalPolicy` 写入权威旋钮，直接写事件可能与投影状态不一致（`dsh-permission-presets/lib/index.js` 注释：`set()` “通过各自的权威 setter 写入每个变化的旋钮，因此两个预设共享同一组取值时，选择事件仍会保留用户意图”）。
- **建议**：默认不修改会话权限，继承会话/工作区策略；确需高权限的步骤（如 CUA/浏览器登录）在界面上明示并经 `ctx.userApproval` 或工具 `ask` 策略审批；把“提权策略”做成 `Config` 字段（默认 `workspace-write`）。

#### B. 密码明文外泄面（P0）

- **事实 1（模型/日志）**：`buildMenuLoginPrompt` 在提示词里明文给出 `密码=${account.password}`（`src/analysis.js:305`），由 `runMenuSync` → `loginAndGetAuth` → `runAgentTurn` 以 `followup` 写入会话。dsh 的“模型可见即已记录”意味着该明文会进入持久会话日志（`session` 存储），并发送给模型网关。
- **事实 2（磁盘/Git）**：`secrets.local.json` 明文存于 `<workspace>/.dsh-touchstone/`（`src/config-store.js:18,92-101`），无 `.gitignore` 保障；`README` 与技能文档宣称“不入 Git”“不返回密码”，但未在插件侧落盘忽略规则。
- **事实 3（未用 seam）**：dsh 提供 `ctx.credentials`（按插件 id 的凭据记录、引用名解析、轮换即生效、不落配置）。头部插件普遍使用（dsh-pet/whale-widget/dsh-im/mobile/remote/skills-manager）。
- **建议**：密码改存 `ctx.credentials`（键按工作区+账号 id 派生）；菜单同步不要在提示词传密码，改为用户在浏览器会话中登录或复用 storageState（由插件打开受控浏览器并请用户完成登录），token/cookie 也不落日志；在写入工作区数据目录时确保 `.gitignore` 包含 `secrets.local.json` 与素材二进制（或把二者移到 `$DSH_HOME` 下，仅将非敏感配置随 Git 共享）。

#### C. 工具契约：自研 `defineTool` 与错误模型（P1）

- **事实**：`src/tools.js:47-64` 的 `defineTool` 仅做字段拼装；`execute` 内部无入参形状校验（如 `Number(args.base_version)` 在缺失时为 `NaN`，由 store 侧报错，但错误码/结构不统一）；错误返回 `{ok:false}` 而非抛 `HarnessError`，导致 PTC 模式下程序化调用只能拿到普通文本错误，且 `tool/result` 的 `error.info.code` 缺失；`output.schema` 全部是 `{type:'object'}`，失去规范值约束。
- **对照规范**：`docs/cookbook/adding-a-tool.zh.md` 的三条硬约定——“参数已为你校验”“抛出带稳定 code 的 `HarnessError` 子类”“返回规范 JSON 值，render 负责自然语言”；以及“直接注册原始 JSON Schema 工具自行负责输入校验”。
- **建议**：宿主与客户端共用 `@deepseek-ai/dsh-tools` 的 `defineTool`（加入 `peerDependencies`/`devDependencies` 并外部化）；为每个工具声明精确的 `output.schema`；把 `StoreError`/`RunnerError` 改为 `HarnessError` 子类并保留现有稳定 code；在 `execute` 中先做跨字段校验（如 `apply_steps` 必须带 `base_version`）。

#### D. 配置中心与“无硬编码可调参数”（P1）

- **事实**：无 `Config` 导出，`cordis.patch.yml` 无 `config`；所有超时、上限、截断、轮询间隔写死（清单见 4.1 S6）。`project.json` 的 `settings` 是数据文件而非插件配置，且没有暴露修改入口（`updateProjectSettings` 零调用）。
- **对照**：规范要求“能否在 `cordis.yml` 中改变这个值，而不需要修改代码”；主流插件均导出 Schemastery `Config`（本样本 9/17 明确导出，其余多通过 patch `config:` 显式给默认项），并由 `settings.section`/`plugins.bundle.config`/`plugins.row.config` 等页面提供配置表单（见 5.3）。
- **建议**：拆分两层——**部署级配置**（`Config`：默认超时/上限/并发/自动 Git 同步间隔/自愈开关/模型选择策略/路由挂载开关）与**项目级数据**（工作区 `.dsh-touchstone/project.json`，仅保留产品概念如阶段顺序、规则库）；项目设置补 API/工具/界面；用 `Config` 的 volatile 同步能力（`WebBootEntry.config`）把可展示配置同步到浏览器。

#### E. 执行面与存储面绕过 seam（P1）

- **事实与影响**：`ctx.shell` 直调绕过 `dsh-tool-bash` 的审批/沙箱策略与 `tools/*` 钩子（`cc-safety-net`、`openviking` 这类策略插件因此无法拦截试金石的终端步骤）；`child_process.execFile('git')` 完全在 dsh 进程模型外；`fetch` 不经过任何代理/网络策略；`node:fs` 直写工作区意味着未来把工作区指向远程环境（dsh 0.4 的 workspace environments / ssh provider）时插件无法工作。
- **建议**：终端步骤改由“工具调用”执行（注册内部/模型可见工具并在会话中调用，天然进入 `tools/pre-execute` 策略与审批），或至少显式传 `sandboxPolicy` 并接入 `ctx.userApproval`；git 通过 `ctx.subprocess` 或 `ctx.shell`（带 workdir）执行；文件读写逐步迁到 `ctx.fs`（保留本地快捷路径）；HTTP 统一封装为走 `ctx.web` 或集中出口，便于代理与审计。

#### F. 包清单、构建与文档一致性（P1）

- `dsh.client.inject` 缺 3 个直接依赖包（S3）；`peerDependencies` 只有未使用的 cordis；无 `license`/`prepare`/`engines.node`；`pnpm-workspace.yaml` 占位符非法；`files` 把 `src`/`docs` 打进发布包；README/补丁注释/设计文档多处与实现不一致。
- 客户端 `window.__ModuleLoader__.load` 包装与官方一致，但 CSS 通过 `<style id="dsh-touchstone-style">` 直接注入 `document.head`，并在 `style.css:21-59` 声明全局 `:root` 变量与 `body[data-ds-dark-theme]` 选择器；主流做法是模块内 import CSS 或通过 `dsh.client` 样式隔离（`ClientIsolation: style/script`）。

### 4.3 做得好的地方（值得保留）

- **核心扩展点选择正确**：tools/commands/skills/systemPrompt/slots/tool.call.toolview/connection 精确路由全部踩在官方文档化的扩展点上，没有私改配置树，也没有绕过插件加载器。
- **组合包形态标准**：`dsh.bundle.patch` + `dsh.client` + `./client` 导出 + `exports["./locale/*.json"]` + `engines.dsh` 该有的都有；客户端产物格式与官方 loader 契约一致（外部 `react`/`react/jsx-runtime`）。
- **产品自身设计扎实**：业务线“待启用版本 / 生效版本 / 历史不可变”的版本模型、阶段顺序校验、前置数据声明、聊天修改只生成待启用版本、自愈只对 `step_outdated` 且拒绝弱化 `expected`、运行互斥与证据/报告落盘，都是清晰的领域设计。
- **本地优先与 Git 友好**：数据随工作区、目录结构可读、无外部服务依赖，契合 dsh“工作区即项目”的本地优先哲学；`attachSession` 把运行会话归属到工作区便于追溯。
- **文档与验证意识**：`docs/` 有可行性、spike、MVP 报告与截图；`spike/` 提供离线 mock 模型补丁；README 给出隔离 `DSH_HOME` 的安装/启动方式，说明团队清楚规范安装路径。

---

## 5. GitHub 主流 dsh 插件架构与系统设计

### 5.1 市场全景

- 17,893 个插件里，绝大多数是“小而专”的增量插件（按目录 Top 100 看：`tools` 18、`ui` 11、`session` 8、`model` 8、`remote` 6、`workflow` 6、`memory` 6、`browser` 4、`fun` 4、`theme` 4、`notify` 4 等）。
- 头部插件的共同特征不是“功能多”，而是**接入深而边界清**：一个功能一个插件，靠 `inject` 拿官方服务，按官方 seam 提供服务/工具/钩子/UI，不重造内核。
- 从 `capabilities` 看，头部插件普遍申请 `fs-*`/`network`/`env`（本地能力型），但会把机密、进程、策略处理交给 dsh 的 seam；`credentials` 在头部占 21%。

### 5.2 四种架构形态

| 形态 | 特征 | 代表 | 适配场景 |
| --- | --- | --- | --- |
| A 双半体 Host + Client（主流，14/17） | `dsh.bundle.patch` 插入一行；Host 半侧 Cordis 插件 `inject` 官方服务（`tools`/`commands`/`webServer`/`connection`/`settings`/`agents`…），注册工具/命令/技能/路由/策略；`dsh.client` 声明浏览器半侧，按包名挂载，注册 slots；两侧通过同源 HTTP 或 dsh RPC/Remote 通信 | dsh-context、dsh-better-sidebar、dsh-pet、dsh-agent-teams、dsh-im、dsh-remote、dsh-skills-manager、dsh-mobile-plugin、modlens、dsh-ops | 需要独立面板/设置页/聊天卡片的插件 |
| B 纯 Host 能力/策略插件 | 不注册 UI 或只注册轻量 UI；以工具、命令、技能、系统提示词、工具钩子或服务提供能力；常见于“替换/增强内核行为”或“接入外部系统” | cc-safety-net（`tools.guard` + `tools/post-execute`）、openviking-dsh-memory（`agents/sessions/tools` + 生命周期钩子 + MCP + skills）、dsh-windows-mcp（载体包挂官方 MCP 客户端桥）、billion-context（上下文压缩服务 + 覆盖/禁用官方 compaction 行） | 策略、记忆、模型/上下文、外部协议桥接 |
| C 载体 / 聚合 Bundle | 自己几乎无业务代码，只贡献 `cordis.patch.yml` 组合多行：挂官方包或自家子包；每行可单独禁用；支持聚合包防重复挂载 | dsh-windows-mcp（挂 `@deepseek-ai/dsh-mcp-client` 桥接行 + 自带诊断工具）、`@linxin666/dsh-web-all`（聚合多个子包，行 id 命名空间 `web-ui-*`，补丁自动生成）、dsh-plugin-wallpaper-engine（主包 patch 引用多个子包功能行） | 功能套件、依赖官方能力的包装、避免重复造轮子 |
| D index 注入式 UI（少数派） | 不用 `dsh.client`，Host 半侧用 `webServer.register` + `webServer.tapIndex` 注入自带 JS 资源 | dsh-whale-widget | 轻量挂件；不如 `dsh.client` 模块规范，但验证了 WebServer 的扩展面 |

### 5.3 架构共性：主流插件是这样设计的（10 条）

1. **清单即契约**：`package.json` 的 `dsh` 字段（`bundle.patch`、`client.platform/inject/immediately`、`dataDirs`、`compatibility`、`engines.dsh`）是唯一真源；入口名即包名；`cordis.patch.yml` 只有 `insert` 行，极少覆盖官方行，覆盖时整块重述 `config`（如 `billion-context` 注释明确记录“patch 替换整行 config，需同步维护”）。
2. **声明式配置（Config schema）**：导出 Schemastery/zod 的 `Config`，默认值在 schema，部署方在 profile patch 的 `config:` 覆盖；配置页注册 `settings.section` / `plugins.bundle.config` / `plugins.row.config` / `plugins.detail.section` 等 slot，复用 dsh 的插件页面与 volatile 配置同步（`WebBootEntry.config` 自动把顶层 volatile 字段同步给浏览器）。`dsh-ops` 单行配置包含 global/多 preset 子开关，`dsh-better-sidebar` 用 `Config` 生成完整设置页。
3. **组合优于堆叠**：大插件拆成多个 loader 行/子包，一行一个可独立禁用的能力（`dsh-ops` 的 `host.plugin({name:'dsh-ops/consumer-*'})` 子插件化 + preset 注册；`wallpaper-engine` 主包 + 10 个子包行；`web-all` 聚合包自动生成 patch 并给行 id 加命名空间避免冲突）。`dsh-better-sidebar` 甚至用 `!!js` 表达式在聚合包已挂载时自动让出挂载权，防重复路由。
4. **复用官方 seam，不自建平行能力**：`dsh-windows-mcp` 不重写 MCP，只挂官方 `dsh-mcp-client` 桥接行；`openviking` 挂 MCP 与 skills；`cc-safety-net` 只做 `tools.guard` + `tools/post-execute`；`billion-context` 通过官方 compaction 行 id 覆盖/禁用并注册策略服务；`dsh-ops` 通过工具注册表根/preset 注册来替换文件工具面。对照：`dsh-touchstone` 自己实现了 LLM 会话编排、浏览器执行器、git 客户端、HTTP 客户端、JSON 存储与 API 路由，重复建设较多。
5. **作用域与权限纪律**：按 agent 作用域注册（`agent.ctx.effect`）、按会话限制工具（`agent.ctx.tools.restrict({deny})`、`tools.guard` 返回拒绝理由、`tools/pre-execute` 拦截），不修改用户会话的权限；需要路由认证时用 `webServer.register` 默认 `auth:'required'` 或 `connection.fetch.register`（owner-only），并在 `ctx.effect` 内注册以便卸载回收（`dsh-agent-teams` 封装 `authenticatedWebRoutes`、`openviking` 监听 `tools/change` 动态同步策略）。
6. **渐进披露与上下文预算**：不外挂庞大常驻内容——`dsh-ops` 做动态工具目录/PTC 目录/按 preset 披露；`openviking` 主要靠 MCP 目录 + skills，只注入短提示；`dsh-context` 自身不注册模型工具，纯观测/UI。`dsh-touchstone` 20 个全局工具 + 常驻系统提示词 + 技能三者叠加，上下文成本与工具冲突面偏大。
7. **生命周期合规**：所有注册在 `ctx.effect` 或通过服务 tracker 绑定调用方 ctx；卸载即回收；外部进程/子代理用官方 `ctx.subprocess`/`ctx.shell`/`ctx.subagents`；长任务用 `ctx.jobs.start` 并绑定 `owner: exec.agent`（见 `adding-a-tool` 的 job 示例与 `dsh-jobs` 的所有权语义）。对照：`dsh-touchstone` 的模块级 Map 与无主 job 是反例。
8. **防御式兼容**：`engines.dsh` 写多区间或 `compatibility.dshReleases`（`dsh-pet`、`dsh-im`）；`dsh-ops` 启动时 `assertHostFloor` 给出具名诊断；`dsh-agent-teams` 兼容层 + 服务键候选（`['webServer','httpServer']`、`['workspaceRegistry','workspace']`）；`dsh-context`/`billion-context` 用私有兼容逻辑兜住多个 dsh 版本。`dsh-touchstone` 的 `engines` 范围正确，但业务代码对 `permission/preset` 事件、`connection.fetch.register` 形状、`job.updateProgress` 等内部契约无兼容探测。
9. **数据与凭据分治**：项目态数据放工作区（`dsh-agent-teams` 用 `<workspace>/.agent-teams/`，与 touchstone 思路一致，说明工作区存储本身有先例）；用户级/插件级数据用 `dsh.dataDirs` 清单声明（`wallpaper-engine` 的 `dsh.dataDirs` 含配置、资产、缓存、环境变量、允许家目录外路径）；机密统一走 `ctx.credentials`。对照：`dsh-touchstone` 工作区存储方向可接受，但机密混入工作区且未保护。
10. **工程化与分发**：样本 17/17 有 `license`（MIT/Apache-2.0），多数有 `build`/`test`/`typecheck`/`lint`/`verify:*` 脚本、类型声明、README 多语言、`icon.svg`/截图与 `locale/*.json`（`meta.title/description/detail`），并发布 npm 预构建产物或 tarball；`dsh-context`、`dsh-pet`、`dsh-ops`、`dsh-agent-teams` 还有契约/兼容/回归验证脚本。对照：`dsh-touchstone` 无测试、无类型、无 license。

### 5.4 代表插件拆解

| 插件（下载量/Star） | 形态 | 核心机制（证据） | 对 dsh-touchstone 的启示 |
| --- | --- | --- | --- |
| `dshmarket`（198万/15.6k） | A + 市场 | 安装于本机 `~/.dsh/profiles/web/node_modules/dshmarket`；`dsh.bundle.patch` 插一行；`dsh.client.inject` 列 locale/settings/theme；peer 声明 `dsh-settings`/`schemastery`；`exports` 暴露 `./client`、`./locale/*.json`、`./update-api-v1` | 市场渠道本身也是普通 bundle；规范的 `exports`/`inject`/语料文件是分发基础 |
| `billion-context`（306万/9.8k） | B + 覆盖行 | `dsh.bundle.patch` 默认针对 host-plane 的 compaction 行 `auto: false` 并禁用 `/compact` 命令；独立 always-on 门控条目避免被 kill-switch 连带；`dsh.client` 仅 platform web；`prepare` 校验 dist 就绪；兼容多 harness 入口（dsh/opencode/pi/acp） | 覆盖官方行要“整块重述 + 保持禁用开关独立”；多 harness 复用同一内核时用适配层区分入口 |
| `dsh-context`（80万/5.8k） | A（典型双半体） | `exports` `.`/`./client`/`./locale/*.json`；`engines.dsh` 多区间；`inject` 含 `dsh-api-remotes`、`dsh-client-connection`、locale、conversation、settings、sidebar-right；Host 用 `connection.fetch.register` 注册数据路由并调用 `systemPrompt.section`；Client 注册 `sidebar.panellist`+`main`+`sidebar.right.pane.tab`+`conversation.view`+`plugins.bundle.config` 等 10+ slot | 同一功能面同时提供侧栏主面板、右栏标签、会话内视图与配置页；Host/Client 职责清晰、全走官方 slot |
| `dsh-ops`（22万/6.6k） | A + 组合式 | 单行 `name: dsh-ops` 与包名一致；导出 `Config`；`apply` 内 `host.plugin(...)` 按 feature slice 挂子插件（consumer-minimal/standard/ptc/ops-ptc、panel、tui、download-guard）；`registerOpsPtcPreset` 运行时注册 preset；`assertHostFloor` 启动诊断；Rust worker 提供文件/文档工具 | 单体插件可内部拆成多个可独立开关的子 fiber；“一个行 + 一份 schema”承载多特性时要有 floor 检查与诊断 |
| `dsh-better-sidebar`（46万/5.6k） | A（大型 UI 工作台） | Host `inject = ['webServer','sessions','connection','tools']`，注册 `/sidebar/...` 路由与 `tools.register`；`dsh.client.inject` 列 5 个官方包；Client 注册 10+ slot（右栏、会话头部、设置页、shell.overlay、toolview 等）；补丁用 `!!js` 表达式检测聚合包已挂载时自动 `disabled` 防双挂 | UI 状态/工具数据走 `webServer` 与 `connection` 两条官方通道；聚合兼容要显式做防重 |
| `dsh-pet`（40万/7.5k） | A（重资产客户端） | Host `inject` 6 个服务（webServer/agentDefaultModel/credentials/llm/commands/connection），`commands.register` ×3、`webServer.register`；`dsh.compatibility.dshReleases` 显式列兼容版本；assets 随包发布，独立桌面壳与 standalone bin | 机密用 `credentials`、模型选择用 `agentDefaultModel`；重资产 UI 明确声明 `immediately` 与兼容矩阵 |
| `dsh-mobile-plugin`（1242万/1.2k） | A + 双宿主 | Host 半 `inject = ['webServer']`，另带 `cordis.mobile-host.yml` 与 `bin: host.js` 供无头宿主显式 overlay；补丁注释详细说明“裸名解析在无头宿主会整树失败”的坑与规避；`immediately: true`；自带凭据模块与扩展注册表 | 同一插件面向不同宿主（桌面 GUI / 无头）时应拆宿主专属 patch 文件，并了解 loader 解析失败会拖垮整棵树 |
| `dsh-remote`（69万/0.5k） | A（协作型） | `engines.dsh` 精确枚举多版本；`peerDependencies` 覆盖 host-webserver/commands/system-prompt/tools/client 包；补丁不硬依赖 better-sidebar，Client 动态发现 `betterSidebar` 服务再挂载扩展页签 | 可选依赖用动态发现而非强依赖；严格声明 engines 与 peer 范围 |
| `dsh-windows-mcp`（38万/4.3k） | C（载体包） | 自带 Host 仅注册一个诊断工具 `windows_mcp_doctor`；补丁插入官方 `@deepseek-ai/dsh-mcp-client` 桥接行并默认 `disabled: true`（避免 `uvx` 解析阻塞启动），安装器把启用行写回 profile 自有 patch 并加 `# >>>` 标记 | 不自研协议桥，挂官方桥接行并把“可能卡启动的重活”默认关闭、由用户显式开启 |
| `cc-safety-net`（30万/2.3k） | B（策略钩子） | 入口仅 `inject: ['tools']` + `apply`：`ctx.tools.guard(...)` 做单调拒绝，`tools/post-execute` 用 `additionalContexts` 提示未声明的 shell 工具；补丁用相对路径 `./index.js` 挂载 | 纯策略插件可以零工具、零 UI，只依赖工具钩子；对“未声明的命令工具”给出可操作引导 |
| `@openviking/dsh-memory-plugin`（6万/44k repo） | B（记忆/生命周期） | `inject = ['agents','sessions','tools']`；按会话策略 `agent.ctx.tools.restrict/guard`；监听 `agent/created`、`agent/pre-step`、`session/event`、`compaction/start`、`tools/*`；挂载 MCP 与 skills；用 `ctx.provide('openvikingMemory')` 暴露服务；启动失败降级为关闭 | 记忆/增强型插件应把生命周期钩子用全、按 agent 作用域限制工具、对外提供命名服务而非全局状态 |
| `@nanmicoder/dsh-agent-teams`（10万/3.5k） | A（多智能体） | 入口 `inject = ['tools','llm','subagents','systemPrompt','agents']`；导入 `@deepseek-ai/schemastery` 导出 `Config`、`@deepseek-ai/dsh-llm` 的 `createUserMessage`；注册工具 + 系统提示词段 + 命令 + 子代理；状态放 `<workspace>/.agent-teams`；路由用 `authenticatedWebRoutes` 包裹并 `ctx.effect` 注册；维护 `harness-compat.js` 与服务键候选 | 与 touchstone 同为“工作区状态 + 多步骤编排”，但它复用 `subagents`/`llm` seam、导出 Config、有兼容层与大量 verify 脚本 |
| `@michengai/dsh-skills-manager`（18万/0.7k） | A | Host `inject = ['skills','tools','sessions']`；`skills.register` + `tools.register` + `fetch.register` + `webServer.register`；Client 用 `dsh.client.inject` 完整声明 3 个客户端包；`engines.dsh >=0.2.2-rc.1 <0.5.0-0` | 同一功能同时动 skills/tools/routes 时按 seam 分别注册并全部声明依赖 |
| `@liustack/modlens`（22万/5.2k） | A + CLI 复用 | `exports["."]` 指向 `./dsh/index.js`、`./client` 指向 dsh 客户端、`bin` 仍保留 CLI；`dsh.client` `immediately: true`；补丁一行 `@liustack/modlens` | 同一仓库复用 CLI 与 dsh 入口时用 `exports` 分流，dsh 入口不耦合 CLI |
| `@xmanrui/dsh-im`（18万/4.2k） | A（一体化集成） | 10MB 级 Host 产物；`dsh.client.inject` 列 5 个官方包；`compatibility.profiles:['web']` 与 `dshReleases`；声明 `credentials`/`permissionPresets`/`sandbox` 等全套 seam 能力 | 大型集成插件把“凭据/权限/沙箱/路由/UI”逐项对齐官方 seam 并在清单声明兼容画像 |
| `dsh-plugin-wallpaper-engine`（17万/11k） | A + 数据目录声明 | `dsh.dataDirs` 在清单中声明配置/资产/缓存目录、环境变量与 `resolve` 规则、`allowOutsideHome`；补丁把主包与 10 个子包分别作为独立行挂载；Client `inject: ['@deepseek-ai/dsh-client-runtime']` | 插件自有数据目录可用清单声明，便于环境隔离与用户理解 |
| `dsh-whale-widget`（24万/7.8k） | D（非 client 模块） | 仅 `dsh.bundle`，无 `dsh.client`；Host 用 `webServer.register` + `tapIndex` 注入自带 `assets/whale-widget.js` | 轻 UI 可绕过 client 模块，但失去模块化/隔离，非首选 |

### 5.5 主流系统设计提炼（给 touchstone 的“参照系”）

1. **分层**：`manifest（声明） → cordis.patch.yml（装配） → Host 插件（服务/工具/钩子/路由） → Client 插件（slots） → 共享数据目录/凭据/存储`。
2. **能力沿 seam 接入**：模型能力→`tools`/`skills`/`systemPrompt`；人机交互→`commands`/`ui-workspace`/slots；持久→`storage`/`credentials`/`dataDirs`；进程→`subprocess`/`shell`（带 sandbox）；后台→`jobs`；多智能体→`subagents`；网络→`web`。
3. **一次只做一件事 + 行级开关**：一个功能一个可禁用的行/子插件；默认配置安全（如桥接行默认 `disabled`）。
4. **配置即文档**：`Config` schema + 配置页 + volatile 同步；默认值安全且可被 profile patch 覆盖。
5. **与宿主版本共存**：多区间 engines / `compatibility` / host floor / 服务键候选 / 可选服务降级。
6. **可验证**：`test`/`verify:*`/`typecheck`/`lint` 脚本与构建产物 gate；market 元信息（locale、icon、截图、capabilities/redLines）。

---

## 6. 对比矩阵：dsh-touchstone vs 主流头部插件

| 维度 | dsh-touchstone | GitHub 主流头部插件 | 差距 |
| --- | --- | --- | --- |
| 清单完备性（bundle/client/engines/exports/locale） | 基本齐全，缺 `license`/`prepare`/`engines.node`，`dsh.client.inject` 缺 3 条直接依赖边 | 17/17 有 license，完整声明 client inject/engines/compatibility，多数有 `prepare` 或预构建 npm 发布 | 中等 |
| 挂载与组合粒度 | 单行单体（`id: touchstone`，全部能力在一个 `apply`） | 单行+子插件（ops）或多行/多子包（wallpaper、web-all），每行可独立禁用 | 大 |
| 配置（Config/Schemastery） | 无 Config；硬编码 15+ 处；工作区“设置”无入口且含死字段 | 导出 Config、profile patch 可覆盖、配置页 slot + volatile 同步 | 大 |
| 工具契约 | 自研 defineTool、无入参校验、错误非 HarnessError、输出 schema 宽泛、20 个全局常驻 | 官方 `defineTool`；工具/命令/钩子按需；渐进披露/PTC/条件注册（ops、windows-mcp、cc-safety-net） | 大 |
| Host 路由 | `connection.fetch.register` ×40（合法、owner-only），无请求 schema 校验，buffered 大 body 有上限风险 | `webServer.register` 默认 required auth 或 `connection.fetch.register`，多与 `ctx.effect` 搭配；`agent-teams` 封装 `authenticatedWebRoutes` + ETag + body 校验 | 中等 |
| 安全/权限 | 强制 `danger-full-access`、审批 `never`、shell/git/fetch 绕过 seam、密码进提示词与日志、明文 secrets 未 gitignore | 凭据走 `credentials`；权限/沙箱/审批走官方服务；钩子型插件用 `tools.guard`/`restrict` 做限制而非提权 | **大（红线）** |
| 数据/存储 | 工作区 `.dsh-touchstone/` JSON + 原子写 + 进程内锁；无迁移/恢复；菜单同步破坏版本不可变 | 工作区态有先例（agent-teams）；插件级数据用 `dataDirs`/`storage`；secrets 用 `credentials` | 中等 |
| 生命周期/HMR | 顶层注册合规；模块级 Map、无主 job、忽略 disposer、HMR 后运行态丢失 | 全面 `ctx.effect`、服务绑定调用方 ctx、job 带 owner、按 agent 作用域注册 | 中等 |
| 兼容性防御 | 仅 `engines.dsh`；业务依赖若干未文档化字段/事件，无候选键/floor/兼容层 | 多区间 engines、`compatibility`、`assertHostFloor`、服务键候选、可选服务降级 | 中等 |
| 客户端 UI | 3 类 slot 合规、20 张卡片；无配置页；中文硬编码；全局 `<style>`；`:root` 全局变量 | 10+ slot 布局（面板/右栏/设置/会话内/overlay/插件页），i18n、主题 token、样式隔离 | 中等 |
| 测试/类型/CI | 无（0 测试、纯 JS、无 lint/typecheck/CI） | 多数有 test/typecheck/lint/verify 脚本，TS 类型与 `.d.ts`，部分有兼容/回归验证 | 大 |
| 分发 | 未发布 npm，仅 link 安装；README 与实现漂移 | npm 预构建/tarball，`locale` meta + icon/截图 + capabilities 标签，README 多语言 | 中等 |
| 领域内聚/可维护性 | 8 个业务模块 + 2 个超大 JSX（1,286/558 行），共享可变模块状态，store/runner/api 强耦合 | 小包、清晰分层（service/tools/state/compat/web-routes），verify 脚本守门 | 中等 |

综合评级（5 分制，主观）：
- 清单与挂载：4 / 5
- 扩展点正确性：4 / 5
- 配置与组合设计：1.5 / 5
- 安全与权限合规：1 / 5
- 生命周期与健壮性：2.5 / 5
- 工程与生态成熟度：1.5 / 5

---

## 7. 差距分级与演进路线

### P0（安全红线，建议先做）

1. **取消静默提权**：删除 `applyFullAccessPermission`（或改为仅在用户显式配置 `danger-full-access` 时启用并继承会话策略）；不要在插件内写 `approval/policy: never`；如需高权限，通过界面/工具显式请求授权，并走 `ctx.userApproval`/工具审批流。
2. **切断密码外泄**：菜单同步提示词中移除 `account.password`；改为用户在受控浏览器会话内登录（`storageState` 复用）或经 `ctx.credentials` 授权后由宿主侧代填，不把明文交给模型；日志/证据脱敏。
3. **机密与素材落盘保护**：`secrets.local.json` 改用 `ctx.credentials`（按插件+工作区+账号引用）；若保留工作区文件，插件初始化时写入/校验工作区 `.gitignore`（`secrets.local.json`、`materials/`），并把 `materials/` 移出 Git 或明确排除；Windows 下 `chmod` 无效须在文档与实现上正视。
4. **修复版本不可变破坏**：`runMenuSync` 回写 `page_path` 必须走 `applySteps` 生成待启用版本（或单独菜单映射层），不得直接改 `versions/<id>/vN.json`。
5. **修复 `pnpm-workspace.yaml` 占位符**并为 `esbuild` 明确 `true/false`（否则 pnpm 10 安装行为不确定）。

### P1（规范对齐，1–3 周）

6. **导出 Schemastery `Config`**：默认超时/上限/并发/自动 Git 同步间隔/自愈开关/模型策略/路由挂载/数据目录；把 `project.json.settings` 中真正可调的迁入 Config（或补全项目级设置 API/UI 并消除死字段），接入 `plugins.bundle.config`/`settings.section` 配置页。
7. **工具改造为官方 `defineTool`**：引入 `@deepseek-ai/dsh-tools`（peer+dev）与类型；精确 `output.schema`；入参校验与 `HarnessError` 子类（保留现有 code）；按场景用 `ctx.tools.register(def, { when })` 条件注册或合并工具，降低 20 个常驻工具的上下文占用；常驻 `touchstone:guide` 压缩或迁到工具 `description`/`guidance`。
8. **执行面回归 seam**：终端步骤改由工具/审批/沙箱执行（或显式 `sandboxPolicy` + 审批）；git 改 `ctx.subprocess`/`ctx.shell`；HTTP 出口集中封装（走 `ctx.web` 或受控代理）；文件迁 `ctx.fs` 或至少集中封装以支持远程工作区；`jobs.start` 传 `owner: exec.agent`（工具触发时），并给运行互斥加跨进程锁/启动时收敛遗留 `running`。
9. **清单补齐**：`dsh.client.inject` 补 `dsh-client-ui-slots`、`dsh-client-ui-workspace`、`dsh-api-workspace-controller`；`peerDependencies`/`devDependencies` 补实际使用的官方包并移除无用的 cordis 声明（或真正 import 其类型）；补 `license`、`engines.node`、`prepare`（或明确只走 npm 发布并以 `lib` 预构建交付）；`files` 精简（`src`、`docs`、`README` 是否随包发布按需）；评估把行 id 改为 `dsh-touchstone`。
10. **文档对齐**：README 工具数/命令数/入口文件名、`cordis.patch.yml` 注释、`docs/config-center-gap-and-design.md` 状态更新；补充实际能力说明。

### P2（架构升级与生态化，1–2 个月）

11. **拆分与组合**：把单体拆为“核心服务 + 工具消费 + UI 客户端”（参考 capability-seams 三角色；可为 `dsh-touchstone` 提供 `touchstone` 服务，tools/api/UI 作为消费者；或至少子插件化为 `touchstone/runner`、`touchstone/tools`、`touchstone/api`、`touchstone/menu-sync`，每项可独立禁用）。
12. **类型化与测试**：迁 TS（或 JSDoc + `// @ts-check`），生成 `.d.ts`；补 Vitest 单测（store 版本/不可变、runner 状态机、API 校验、DSL 执行器）+ mock 模型集成测试；CI 跑 typecheck/build/test；为 dsh 兼容性加一个 `verify:compat` 脚本（参考 agent-teams / ops）。
13. **渐进披露与结果质量**：工具按读取/写入/运行分组并配条件注册；大输出使用 `output.schema` + 证据文件引用；运行完成通过 job 通知或 `agent.inject` 回推结论，减少阻塞式 `run_wait` 轮询。
14. **客户端规范化**：接入 `dsh-client-locale` 做中英；使用主题 token 并移除 `:root`/`body[...]` 全局选择器（或走样式隔离）；补 `sidebar.panellist.trailing` 计数等可选增强；在插件页注册配置入口。
15. **兼容性防御**：读取 `webServer`/`workspaceRegistry` 等服务时保留候选键并做能力探测；对 `permissionPresets.names`、`connection.fetch.register`、`session.append` 事件名加特征检测与降级；声明 `compatibility`/多区间 engines 并加 host floor 诊断。

### 三阶段路线图

| 阶段 | 目标 | 关键交付 | 验收标准 |
| --- | --- | --- | --- |
| 第 1 阶段（P0，约 1 周） | 消除安全红线与数据破坏 | 权限继承策略、密码不入提示词/日志、credentials 或 gitignore 保护、菜单同步版本化、pnpm 占位符修复 | 代码审查无静默提权/无密码入 prompt；新工作区 `git status` 不含 secrets/materials；菜单同步产出待启用版本 |
| 第 2 阶段（P1，2–4 周） | 对齐 dsh 插件规范 | Schemastery Config + 配置页；官方 defineTool + 校验/错误码/输出 schema；jobs owner + 跨进程锁 + 遗留 run 收敛；清单/文档修复 | 可通过 profile patch 修改全部可调参数；工具 PTC 调用失败返回结构化 code；`dsh.client.inject` 完整；文档与实现一致 |
| 第 3 阶段（P2，4–8 周） | 向主流组合式架构收敛 | 拆分包/子插件；TS + 单测/集成测试 + CI；渐进披露与任务通知；客户端 i18n/主题/样式隔离；兼容层 | 各能力行可单独禁用；CI 全绿；上下文 token 下降；兼容矩阵覆盖 0.4.x |

---

## 附录 A：证据索引（本仓文件与行号）

| 主题 | 证据位置 |
| --- | --- |
| 清单与导出 | `package.json:6-46`；`cordis.patch.yml:5-7`；`pnpm-workspace.yaml:1-2`；`scripts/build.mjs:42-52` |
| 宿主注册入口 | `src/index.js:14-58`（apply/inject/skills/systemPrompt）、`src/index.js:61-173`（5 个命令） |
| 工具定义 | `src/tools.js:24-43`（`str/int` 辅助）、`src/tools.js:47-64`（自研 defineTool）、`src/tools.js:494`（循环 register） |
| 权限提升 | `src/analysis.js:32-41`（danger-full-access 与原始事件回退）、`src/analysis.js:63-80`（createRunSession 调用点）、`src/analysis.js:72` |
| 密码入提示词 | `src/analysis.js:299-305`（`buildMenuLoginPrompt` 含 `密码=${account.password}`）、`src/menu-sync.js:196-198`（调用并 `runAgentTurn`） |
| 明文 secrets | `src/config-store.js:18`（secrets.local.json 路径）、`src/config-store.js:92-101`（读写与 chmod）、`src/config-store.js:147-153,176-180`（账号 CRUD 写入） |
| 无 .gitignore 保护 | `src/` 全目录无 `gitignore` 写入；仅 `scripts/migrate_legacy_touchstone.py:396-403` 写工作区 `.gitignore` |
| 执行绕过 | `src/runner.js:300-305`（shell 直调）、`src/git.js:1-20`（execFile git）、`src/menu-sync.js:182-184`（全局 fetch）、`src/action-executor.js:18-31`（createRequire playwright） |
| 后台 job 无 owner | `src/runner.js:225-246` |
| 模块级全局状态 | `src/runner.js:18-19`；`src/store.js:6-15`；`src/git.js:13`；`src/api.js:19,148-153` |
| 硬编码参数 | `src/runner.js:304`；`src/tools.js:318-323`；`src/api.js:149`；`src/menu-sync.js:182`；`src/git.js:14,19`；`src/action-executor.js:50-53,129,213,231,249` |
| 不可配置的项目设置 | `src/store.js:59-79`（默认值与 `updateProjectSettings` 零调用）；`src/runner.js:304,461`（仅两处读取） |
| 版本被直接改写 | `src/menu-sync.js:320-329`（读生效版本、改 `page_path`、`writeJsonAtomic(versionFile(...))`） |
| API 路由 | `src/api.js:228-509`（40 条）、`src/api.js:510-531`（register）、`src/api.js:36-41`（无校验 body） |
| 客户端 | `src/client/index.jsx:1253-1284`（inject/apply/slots）、`src/client/style.css:21-59`（全局样式与深色选择器）、`src/client/api.js:1-22`（fetch 同源） |
| 文档漂移 | `README.md:18`（13 工具/3 命令）；`cordis.patch.yml:3`（src/index.ts）；`docs/config-center-gap-and-design.md:1-13`（过期现状） |
| 测试/许可 | 仓库无 test/spec 文件；`package.json` 无 `license`/`prepare`/`types` |

## 附录 B：主流样本清单与来源

数据源：`https://awesome-dsh-plugin.com`（`~/.dsh/dsh-market/catalog-served/v1/92740845580e564c.json`，2026-12-27 快照）。

| 插件（npm 包名） | 月下载量 | Star | 类别 | 下载版本（审查时） | 主要能力标签 |
| --- | ---: | ---: | --- | --- | --- |
| `dshmarket` | 1,984,062 | 15,614 | market | 1.89.1（本机已装） | shell, dynamic-code, fs-write, fs-read, network, env |
| `billion-context` | 3,061,500 | 9,774 | session | 0.1.219 | shell, fs-write, fs-read, network, credentials, env, llm |
| `dsh-context` | 796,575 | 5,800 | usage | 0.101.2 | fs-write, fs-read, network, env |
| `dsh-mobile-plugin` | 12,415,696 | 1,158 | remote | 0.5.228 | shell, fs-write, fs-read, network, env |
| `dsh-windows-mcp` | 816,386 | 4,346 | tools | 0.2.26 | shell, fs-write, fs-read, network, env |
| `dsh-pet` | 400,686 | 7,462 | fun | 0.4.14 | shell, fs-write, fs-read, network, credentials, env, llm |
| `dsh-plugin-wallpaper-engine` | 170,413 | 11,153 | theme | 1.5.6 | shell, fs-write, fs-read, network, env, host-runtime |
| `dsh-better-sidebar` | 460,907 | 5,590 | ui | 0.37.0 | shell, fs-write, fs-read, network, env, host-runtime |
| `dsh-ops` | 219,388 | 6,599 | tools | 0.5.11 | shell, fs-write, fs-read, network, credentials, env |
| `@nanmicoder/dsh-agent-teams` | 102,887 | 3,494 | workflow | 0.1.34 | fs-write, fs-read, network, subagent, llm |
| `@xmanrui/dsh-im` | 178,559 | 4,228 | notify | 5.16.1 | shell, fs-write, fs-read, network, credentials, env |
| `cc-safety-net` | 296,743 | 2,307 | security | 2.12.5 | shell, fs-write, fs-read, network, credentials, env |
| `@openviking/dsh-memory-plugin` | 59,576 | 44,163（仓库） | memory | 1.0.13 | env |
| `dsh-remote` | 686,664 | 497 | remote | 2.3.1 | shell, fs-write, fs-read, network, credentials, env, host-runtime |
| `@liustack/modlens` | 219,813 | 5,230 | vision | 3.28.1 | shell, fs-write, fs-read, network, env, llm |
| `@michengai/dsh-skills-manager` | 182,346 | 707 | dev | 1.5.29 | shell, fs-write, fs-read, network, env, host-runtime |
| `dsh-whale-widget` | 238,621 | 7,773 | ui | 0.4.3 | shell, fs-write, fs-read, network, credentials, env |
| `@linxin666/dsh-web-all` | 73,102 | 10,912（仓库） | ui | 0.4.41 | dynamic-code, network, credentials |

审查方式：`npm` registry 元数据 → 下载各版本 tarball 到独立临时目录 → 解包后仅读取 `package.json`、`cordis.patch.yml`、README 与打包产物中的字符串/导出，未执行其中任何代码。市场 `downloads` 为 2026-11-28 至 2026-12-27 的合计（npm + npmmirror）。

---

*本报告为静态审查结论；建议在按 P0/P1 改造后，用隔离 `DSH_HOME` + 一个最小真实工作区做回归，验证权限继承、凭据不落日志、配置热更新与工具错误码四项关键验收。*
