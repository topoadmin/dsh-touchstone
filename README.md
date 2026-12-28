# dsh-touchstone（试金石）

> 千锤百测 · 真金自现（Gold stands the test.）

面向 DeepSeek Harness（dsh）应用市场的试金石（Touchstone）测试插件。

- **底层 agent 能力全部由 dsh 提供**：模型、agent 循环、会话、工具执行、知识库/记忆、聊天界面、沙箱。
- **插件只做业务层**：业务线与步骤、版本控制、测试运行编排、失败自愈建议、Git 变更联动与内嵌界面。
- **本地随项目走**：数据保存在工作区 `.dsh-touchstone/`，随 Git 共享，无需部署服务器；一个 dsh 工作区对应一个测试项目。

## 功能

- **业务线步骤**：支持 `session`（dsh 会话执行）与 `terminal`（dsh 终端脚本）两种执行通道；步骤字段沿用业务语言（标题、目标、操作说明、验收标准、菜单/入口/按钮、阶段）。
- **版本与生效**：所有修改（聊天、自愈、Git、手工编辑）直接生成“待启用版本”，运行默认只使用生效版本；人工确认后切换生效版本，历史不可变可回滚。
- **运行编排**：逐步骤执行、实时进度、取消、证据文件与 HTML/Markdown 报告；同一工作区互斥运行。
- **自愈**：失败后由 dsh 会话诊断（步骤过时 / 产品缺陷 / 环境问题），仅对步骤过时生成待启用版本，不弱化验收标准、不自动生效。
- **Git 联动**：维护同步点；按需对比新提交并分析受影响业务线，标记“有代码改动”，必要时生成待启用版本；不安装 Git 钩子。
- **官方聊天**：提供 13 个 `touchstone_*` 工具、内置编辑规则技能与 `/touchstone-status`、`/touchstone-activate`、`/touchstone-sync` 命令；工具调用在聊天中展示自定义卡片。
- **内嵌界面**：侧栏「试金石」主面板，包含业务线看板/详情、步骤编辑、版本历史与差异、待启用版本、运行记录与报告、Git 状态与同步、一键“让 AI 修改”。

## 目录

```
dsh-touchstone/
├── package.json            # 组合包清单：dsh.bundle + dsh.client + engines.dsh
├── cordis.patch.yml        # 组合包配置层
├── scripts/build.mjs       # esbuild 构建：lib/index.js + 懒加载 lib/client.js
├── src/
│   ├── index.js            # 宿主入口：注册工具、接口、技能、命令
│   ├── constants.js        # 工具名、系统指引、内置技能内容
│   ├── store.js            # 本地数据与版本存储
│   ├── analysis.js         # 模型选择、dsh 会话调用、提示词与 JSON 解析
│   ├── runner.js           # 运行编排、终端/会话通道、自愈、报告
│   ├── git.js              # Git 同步点与影响分析
│   ├── tools.js            # 面向聊天模型的工具
│   ├── api.js              # 内嵌界面调用的 /api/touchstone/* 接口
│   └── client/             # 浏览器端界面（index.jsx / api.js / style.css）
├── locale/                 # 应用市场元信息（zh/en）
├── spike/                  # 本地离线验证用 mock 模型（不随插件发布）
├── lib/                    # 构建产物
└── docs/                   # 调研、产品设计、spike/MVP 验证报告与截图
```

## 构建与运行

```bash
pnpm install
pnpm run build        # 或 pnpm run watch

# 在隔离的临时 DSH_HOME 中安装（链接本目录），不影响现有 dsh 配置
DSH_HOME=<临时目录> node <dsh>/lib/bin.js plugin --profile web add D:/github/dsh-touchstone

# 启动隔离实例；如需离线 mock 模型验证可加 --patch spike/spike-mock.patch.yml
DSH_HOME=<临时目录> DSH_PERMISSION_MODE=danger-full-access \
  node <dsh>/lib/bin.js --profile web --patch D:/github/dsh-touchstone/spike/spike-mock.patch.yml \
  --host 127.0.0.1 --port 3181 --no-open
```

> 注意：Windows 默认 `workspace-write` 沙箱下 `ctx.shell` 可能因 ACL 后端不可用而拒绝执行，需使用 dsh 支持的 `DSH_PERMISSION_MODE=danger-full-access` 或可用的沙箱环境。

## 文档

- [docs/product-design.md](docs/product-design.md)：产品与交互设计
- [docs/feasibility.md](docs/feasibility.md)：可行性调研
- [docs/spike-report.md](docs/spike-report.md)：最小原型验证报告
- [docs/mvp-report.md](docs/mvp-report.md)：业务主线 MVP 实现与验证报告
