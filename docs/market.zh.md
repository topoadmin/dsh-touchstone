# 试金石（Touchstone）

千锤百测 · 真金自现。

试金石是面向 DeepSeek Harness（dsh）的测试插件：在 dsh 中管理业务线测试步骤、运行测试、查看自愈建议，并与 Git 代码改动联动。数据保存在工作区 `.dsh-touchstone/`，随项目 Git 共享，不需要部署服务器、账号或外部服务；模型、agent 会话、工具执行与聊天界面均由 dsh 提供。

## 核心界面

![业务线看板](assets/mvp/overview.png)

在侧栏「试金石」面板中查看业务线、当前生效版本、待启用版本、最近运行结果与 Git 同步状态。

![步骤编辑](assets/mvp/detail-edit.png)

按业务语言维护步骤：标题、目标、操作说明、验收标准、菜单/入口/按钮与阶段；支持 `session`（dsh 会话执行）和 `terminal`（dsh 终端脚本）两种执行通道。

## 版本与生效

所有修改（聊天、自愈、Git 分析、手工编辑）都会生成待启用版本，运行默认只使用生效版本；人工确认后才切换生效版本，历史版本不可变并支持回滚。

![待启用版本](assets/mvp/proposals.png)

## 运行与自愈

失败后由 dsh 会话诊断失败原因（步骤过时 / 产品缺陷 / 环境问题），仅对步骤过时生成待启用版本，不弱化验收标准、不自动生效。

![运行详情与自愈建议](assets/mvp/run-heal-modal.png)

运行过程支持实时进度、取消、证据文件与 HTML/Markdown 报告；同一工作区同一时间只运行一条业务线。

## 在聊天中使用

插件提供 13 个 `touchstone_*` 工具、内置编辑规则技能，以及 `/touchstone-status`、`/touchstone-activate`、`/touchstone-sync` 命令；工具调用会在聊天中展示自定义卡片。

![官方聊天自定义工具卡片](assets/mvp/chat-tool-card.png)

## 安装与兼容性

- 适用于 dsh `>=0.4.0-rc.1 <0.5.0`。
- 安装后打开任意 dsh 工作区即可使用，无需配置令牌、账号或外部服务；只需当前 dsh 已有可用模型。
- Windows 默认 `workspace-write` 沙箱下 `ctx.shell` 可能因 ACL 后端不可用而拒绝执行，请使用 dsh 支持的沙箱配置或 `DSH_PERMISSION_MODE=danger-full-access`。
- 需要 `git` 命令用于 Git 同步点与影响分析；网页类会话测试依赖用户可用的浏览器/电脑操作能力。

## 数据与隐私

业务线、版本快照、运行记录、同步点、证据文件与报告全部保存在当前工作区的 `.dsh-touchstone/` 目录中，不会上传到外部服务器。插件本身不包含遥测或统计上报；除用户在步骤中定义的命令与本地 Git 操作外，插件不主动访问外部服务。分析与自愈通过用户在 dsh 中配置的模型执行。
