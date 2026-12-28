# 最小原型验证报告（spike）

> 日期：2026-12-28
> 环境：dsh `@deepseek-ai/dsh@0.4.0-rc.1`（`<dsh-install>`），Node v24.24.0 启动，独立临时 `DSH_HOME`（`.tmp/dsh-home`）与独立端口 `127.0.0.1:3181`，未触碰用户现有 dsh 配置与进程。
> 模型：隔离环境没有可用模型 API Key，使用仅用于本地验证的离线 mock 模型适配器 `spike/mock-llm.js`（不随插件发布）。

## 1. 验证结论

**外部插件（宿主 + 浏览器界面同包）可以在不改 dsh 源码的前提下加载运行，并通过构建脚本打出正式产物；关键链路全部走通。**

| 验证项 | 结果 | 说明 |
|---|---|---|
| 外部组合包安装 | 通过 | `dsh plugin --profile web add D:/github/dsh-touchstone` 成功；`--dump-config` 出现 `# == dsh-touchstone` 层 |
| 宿主插件加载 | 通过 | 插件 `apply` 无报错，注册的工具与接口生效 |
| 浏览器界面加载 | 通过 | 启动图包含 `dsh-touchstone/client.js`；esbuild 构建产出的 lazy-CJS bundle 成功加载并注册到插件树 |
| 内嵌页面（侧栏 + 主面板） | 通过 | 侧栏出现「试金石」入口；主面板渲染正常；CSS 通过 `<style id="dsh-touchstone-style">` 注入成功 |
| 界面 → 宿主接口 | 通过 | `GET /api/touchstone/ping` 返回 200；未登录直接请求返回 401 |
| dsh 终端执行通道 | 通过（需权限模式） | `POST /api/touchstone/shell-test` 经 `ctx.shell` 执行 `echo touchstone-shell-ok`，`exitCode: 0` |
| **模型调用插件工具** | 通过（mock 模型） | 官方聊天中模型调用 `touchstone_ping`，工具结果回传并生成最终回复 |
| **自定义工具卡片** | 通过 | 客户端注册 `tool.call.toolview`（key: `touchstone_ping`），展开「已调用工具」后渲染自定义卡片（阶段/入参/结果） |
| **`ctx.agents` 会话执行通道** | 通过（mock 模型） | `POST /api/touchstone/session-test`：插件用 `ctx.agents.create` 创建会话、`followup` 投递任务、`whenIdle` 等待、订阅 `session/event` 收集助手文本；模型成功调用 `touchstone_ping` 并返回结果 |
| 面板一键打开官方聊天 | 通过 | `ctx.uiWorkspace.startSession(undefined, { prompt, whenDraftExists: 'append' })` 成功新建会话并预填提示词 |
| **正式构建脚本** | 通过 | `node scripts/build.mjs`：宿主 `src/index.js → lib/index.js`；客户端 `src/client/index.jsx + style.css → lib/client.js`（懒加载 CJS 工厂包装 + 样式注入） |
| **客户端热更新** | 通过 | 页面不刷新，重建 `lib/client.js` 后约 1~2 秒内页面内容更新（改标题文案实测） |
| 真实模型提供方 | 未验证 | 隔离环境无 API Key；需在配置好模型的 dsh 环境再跑一次冒烟 |
| 宿主插件源码热更新 | 未通过 | 修改 `src/index.js` 后需重启 dsh（链接安装的宿主半侧未自动重载） |

证据截图：

- 构建后主面板、宿主接口、终端执行：[docs/assets/spike/built-panel.png](assets/spike/built-panel.png)
- 官方聊天中的模型工具调用与自定义工具卡片：[docs/assets/spike/chat-tool-card.png](assets/spike/chat-tool-card.png)
- `ctx.agents` 会话执行结果面板：[docs/assets/spike/session-channel.png](assets/spike/session-channel.png)
- 客户端 bundle 热更新验证：[docs/assets/spike/hmr-updated.png](assets/spike/hmr-updated.png)
- 早期原型（未接构建脚本）的一键打开聊天草稿：[docs/assets/spike/chat-draft.png](assets/spike/chat-draft.png)、[docs/assets/spike/panel-results.png](assets/spike/panel-results.png)

## 2. 关键发现

1. **外部客户端 bundle 构建可落地**：
   - 手写与 esbuild 构建都能生成 dsh 需要的懒加载 CJS 格式：
     `window.__ModuleLoader__.load({ id: \`<包名>\`, factory: require => { ...; return module.exports } })`。
   - React、`react/jsx-runtime` 设为 external，运行时由 dsh 共享模块表提供（实测页面可正常使用 `useState`）。
   - 样式可由构建脚本把 esbuild 产出的 CSS 文本注入 `<style id="dsh-touchstone-style">`，无需复刻 dsh 私有打包预设。
   - `npm run build`（`node scripts/build.mjs`）可稳定产出 `lib/index.js` 与 `lib/client.js`。
2. **界面与宿主数据通道用精确接口很干净**：
   `ctx.connection.fetch.register({ path: '/api/touchstone/...', methods: [...], requestBody: 'buffered', fetch })`；
   浏览器同源 `fetch` 自动带会话凭据；未认证请求 401。
3. **Shell 沙箱依赖主机环境（Windows 实测问题）**：
   默认权限模式 `workspace-write` 在本机 Windows 上 `ctx.shell` 报 ACL 沙箱失败
   （`windows-acl-run: SetNamedSecurityInfoW failed (Win32 5)`）；
   用 dsh 官方支持的 `DSH_PERMISSION_MODE=danger-full-access` 启动后执行正常。
   产品含义：终端通道需做能力探测与清晰报错，引导用户切换权限模式，插件不自行绕过沙箱策略。
4. **官方聊天的工具调用默认折叠**：
   模型调用工具后，工具卡片在「已完成 → 已调用工具」展开后才可见；验证脚本需先展开
   `[data-turn-process]` 与 `[data-process-activity]` 两个开关。
5. **官方聊天需要已有工作区**：
   全新 profile 若没有任何工作区，`ctx.uiWorkspace.startSession(undefined, ...)` 会提示「新建会话失败：请先选择工作区」。
   产品含义：面板入口需要检测/引导选择工作区（或在用户确认下创建），否则「快插快用」首次体验会卡住。
6. **mock 模型适配器适合离线验证**：
   通过 `ctx.llm.registerAdapter(['mock'], adapter)` 注册，可实现工具调用、会话执行、工具卡片、标题等全链路验证；
   辅助请求（如生成会话标题）也会走同一适配器，mock 需要处理无工具场景。
7. **热更新边界**：
   客户端 `lib/client.js` 重建后页面可无刷新热更新；宿主侧 `src/index.js` 变更不会自动生效，需要重启 dsh。
8. **隔离验证方式可行**：
   `DSH_HOME=<临时目录>` + `dsh plugin --profile web add ./` + `dsh --profile web --patch ... --port <独立端口> --no-open`
   可在不影响用户现有 dsh 的情况下完整复现安装、加载与界面验证；launcher 参数（`--patch`）需放在应用参数（`--host`/`--port`）之前。

## 3. 复现步骤（原型阶段）

```bash
cd D:/github/dsh-touchstone
pnpm install
pnpm run build

# 1) 隔离 home 初始化 web profile 并安装本包（链接形式）
DSH_HOME=D:/github/dsh-touchstone/.tmp/dsh-home \
  node D:/AIAPP/deepseek-harness/node_modules/@deepseek-ai/dsh/lib/bin.js \
  plugin --profile web add D:/github/dsh-touchstone

# 2) 启动隔离实例（附带离线 mock 模型覆盖层；launcher 的 --patch 必须在应用参数之前）
DSH_HOME=D:/github/dsh-touchstone/.tmp/dsh-home \
DSH_PERMISSION_MODE=danger-full-access \
  node D:/AIAPP/deepseek-harness/node_modules/@deepseek-ai/dsh/lib/bin.js \
  --profile web --patch D:/github/dsh-touchstone/spike/spike-mock.patch.yml \
  --host 127.0.0.1 --port 3181 --no-open

# 3) 浏览器打开日志中带 token 的链接 → 先创建/选择工作区 → 侧栏「试金石」
```

## 4. 原型当前实现范围

- 宿主侧 `src/index.js`（构建到 `lib/index.js`）：注册测试工具 `touchstone_ping`；注册
  `GET /api/touchstone/ping`、`POST /api/touchstone/shell-test`、`POST /api/touchstone/session-test`、
  `POST /api/touchstone/workspace-test`；通过 `ctx.shell` 执行命令、通过 `ctx.agents.create` 创建测试会话。
- 客户端 `src/client/index.jsx` + `style.css`（构建到 `lib/client.js`）：侧栏「试金石」入口、主面板、
  自定义工具卡片、打开官方聊天按钮；支持 esbuild 打包、样式注入与热更新。
- `spike/mock-llm.js` + `spike/spike-mock.patch.yml`：仅用于本地离线验证的 mock 模型与覆盖层。
- 尚未实现任何业务线/版本/自愈/Git 逻辑；下一阶段开始业务主线 MVP。

## 5. 下一步建议

1. 在有真实模型凭据的 dsh 环境复测一次官方聊天的工具调用与卡片。
2. 进入业务主线 MVP：业务线/步骤本地数据与版本模型、官方聊天读写工具、运行编排与两种执行通道、
   自愈建议、Git 按需联动、完整内嵌界面（含工作区首次引导）。
3. 补正式类型检查与更完整的构建配置（TypeScript、locale 元信息、图标、`.tgz` 发布产物）。
