# 试金石配置中心：差距清单与设计方案

> 状态：待评审（本轮只出方案与差距清单，未改动插件代码）
> 对照对象：
> - 旧平台：`<legacy-touchstone>`（FastAPI + SQLite `test_platform.db` + React/Vite 前端）
> - 新插件：`<repo>`（DeepSeek Harness 工作区本地数据插件）
> - 已迁移样例：R01「部门与岗位基础线」已写入 `<frontend-workspace>\.dsh-touchstone`

## 1. 结论摘要

- 旧平台的项目级配置（被测地址、测试账号本、测试素材库、项目菜单同步、业务线完整维护）在新插件的产品设计（`docs/product-design.md`）里属于首版范围之外，当前实现**完全缺失**：没有配置文件、没有 API、没有界面，也没有注入到运行提示词中。
- 因此新插件目前只能做「纯文本步骤 → dsh 会话 → 结论」的闭环：会话步骤不知道被测站点地址、不知道账号、拿不到上传素材、看不到页面路由，R01 的 `page_path` 只能塞进 `data_meta`，界面也不渲染。
- 建议分三期落地：**P0 配置底座**（数据文件 + API + 配置界面 + 旧数据迁移）→ **P1 运行上下文注入**（被测地址/菜单/素材/业务线元信息进提示词、运行前校验）→ **P2 业务线维护增强**（启停、回收站、域管理、前置数据编辑、菜单匹配回填、账号代填）。
- 有三个必须由用户拍板的安全/方案决策：账号密码存储与代填方式、菜单同步的执行方式、素材二进制是否随 Git 提交（详见第 10 节）。

## 2. 差距清单

| 能力 | 旧平台实现（数据 / 接口 / 界面 / 链路） | 新插件现状 | 缺口与影响 |
| --- | --- | --- | --- |
| 被测地址（环境） | 表 `test_environments`（项目 1 共 44 条，启用 2 条：PC `https://example.com/`、H5 `/h5/`）；`GET/POST/PUT/DELETE /api/v1/config/environments`；配置中心「被测地址」页签；运行器 `_load_context` 选 PC 优先的启用地址，`build_page_url(base_url, page_path)` 拼步骤 URL | 无（`project.json` 只有并发/超时/自愈设置） | 会话步骤不知道要测哪个站点，`page_path` 无法拼成可用 URL，无法打开目标页面 |
| 测试账号本 | 表 `test_accounts`（项目 1 共 50 条、启用 8 条）；密码 Fernet 加密（`enc:v1:`，密钥由旧平台 `JWT_SECRET` 派生），列表接口返回明文供旧账号本界面显示；`GET/POST/PUT/DELETE /api/v1/config/accounts`；配置中心「测试账号本」页签；运行器 `_load_context` 把所有启用账号（含解密密码）放进 `ctx.accounts`，由执行器 `fill_account` 代填，提示词只列角色与用户名 | 无 | 登录类步骤没有账号来源；需要安全存储与「模型不可见密码」的代填机制 |
| 测试素材库 | 表 `test_materials`（项目 1 共 55 个、合计约 9.9 MB），文件存于旧后端 `data/materials/<project_id>/`；`GET/POST/DELETE /api/v1/config/materials`（上传 multipart、下载带 CSP sandbox）；配置中心「测试素材库」页签；步骤字段 `material_id/material_ids` 绑定素材；运行器按绑定优先、未绑定按上传关键词匹配筛素材并注入提示词，执行器用 `material_id` 上传 | 无素材存储、无上传接口、步骤模型没有 `material_ids`；R01 步骤 `material_ids` 为空 | 上传类步骤拿不到样包文件；步骤无法绑定素材 |
| 项目菜单同步 | 表 `project_menu_pages`（项目 1 共 99 条，route_path/component/menu_chain）；`POST /api/v1/menus/sync`、`GET /api/v1/menus`；配置中心「项目菜单」页签；同步流程：Playwright 打开 PC 站点用启用账号登录 → 取 token → `GET /prod-api/system/menu/list`（RuoYi getRouters 树）→ 扁平化入库 → 规则精确匹配步骤 `page_path` → AI 批量匹配剩余步骤 → 统计 stale（步骤路由不在菜单中）；项目配置记录 `menu_api_path` 与 `menu_sync` 状态 | 无菜单数据，无同步；Git 影响分析只能用步骤文字，无法用路由/菜单链映射 | 无法把步骤页面地址对齐真实路由；Git 影响分析准确度低；页面改版后无法发现过期步骤 |
| 业务线维护 | 业务域 `business_domains`（12 个）+ 业务线 `business_lines`（60 条 + 回收站 2 条，5 条含前置数据声明）；接口含创建/更新/启停 `/enabled`/软删回收站/恢复/步骤 AI 改写 `rewrite-steps`/版本恢复 `restore`；步骤字段含 `page_path`、`material_ids`、`stage`、`data_meta`（`provides/checks/naming_hint`）、前置校验（prepare/check 必须排 test 前且引用已声明 key）；界面「业务线维护」支持域分组、启停、回收站、页面地址选择、素材多选、前置数据编辑、AI 改写、版本恢复 | 有基础新建/编辑步骤/版本/生效/忽略、生成待启用版本；缺：业务线 `code`、`enabled` 开关、回收站/恢复、域管理/排序、`page_path` 与 `material_ids` 字段、前置数据结构化编辑与阶段校验、页面地址/素材选择器、AI 改写、版本回滚（`activateVersion` 可切旧版本但无「恢复」入口语义） | 业务线只能靠聊天/接口维护，与旧平台的使用习惯差异大；前置数据阶段步骤无法被正确约束 |
| 项目级元信息与运行上下文 | `projects.config`：仓库路径、测试站点、`api_prefix`、H5 站点、`login_mode`、`menu_api_path`、`menu_sync` 状态；运行器把业务线判据/依赖/清理、前置数据、规则等装配进提示词 | `project.json` 仅 `settings`；`buildStepPrompt` 只传业务线名/域/版本 + 步骤字段 + 工作目录，无站点、无账号、无素材、无业务线判据与前置数据 | 即使迁移了配置数据，不注入提示词也等于没用；运行前也没有「缺配置」拦截 |

### 2.1 旧平台关键实现位置（证据）

- 配置中心 API：`<legacy-touchstone>\backend\app\api\v1\config_center.py`（账号/素材/被测地址 CRUD 与素材文件下载）。
- 菜单同步 API 与流程：`app\api\v1\menus.py`、`app\services\menu_sync_service.py`（`run_sync`）、`app\services\menu_sync_lib\parsers.py`（Playwright 登录取 token、RuoYi 菜单树扁平化 `flatten_routers`、`normalize_route_path`）、`menu_sync_lib\matcher.py`（规则匹配 + AI 批量匹配）。
- 业务线维护：`app\api\v1\bizlines.py`、`app\services\bizline_write.py`（`normalize_step`、`normalize_prerequisites`、`validate_step_stages`、`resolve_domain`、软删/恢复、启停）。
- 运行上下文注入：`app\services\bizline_runner_lib\steps.py:83-217`（`_load_context` 组装 `base_url/env_name/steps(page_url)/materials/accounts/line_prerequisites`）、`serializers.py:15-36`（`build_page_url`）、`bizline_runner_lib\materials.py`（绑定素材与关键词匹配）、`script_actions.py:60-245`（提示词中的账号只列角色+用户名、素材清单、阶段约定）。
- 密码加密：`app\core\secret_box.py`（Fernet，`enc:v1:` 前缀，密钥为 `JWT_SECRET` 的 SHA-256）。旧账号备注明确约定：「凭据只在浏览器填写，禁止写入脚本/日志/任务留痕」。
- 旧前端配置中心：`frontend/src/views/Config.tsx` 与 `views/config/`（`EnvironmentsTab`、`AccountsTab`、`MaterialsTab`、`LinesTab`、`MenuTab` 等）。
- 旧库统计（项目 1）：业务域 12、业务线 60（回收站 2）、步骤 550（有 `page_path` 381、绑定素材 17）、含前置数据业务线 5、启用账号 8/50、素材 55 个（9.9 MB）、菜单页 99。

### 2.2 旧平台数据字段摘要

- `test_environments`：`name, kind(pc|h5), base_url, description, is_active`
- `test_accounts`：`role_label, username, password_encrypted, note, is_active`
- `test_materials`：`name, usage_desc, file_name, upload_filename, file_path, file_size, mime, source`
- `project_menu_pages`：`name, route_path, component, menu_chain, is_hidden, sort_order, synced_at`
- `business_lines`：`domain_id, code, name, description, dependencies, criteria, cleanup, prerequisites(JSON), sort_order, enabled, needs_retest, deleted_at`
- `business_line_steps`：`seq, title, goal, material_id, material_ids(JSON), menu_name, entry_name, button_name, description, expected, page_path, stage, data_meta(JSON)`
- `prerequisites` 元素结构：`{ key, label, kind, strategy(check|prepare), required, where_to_add: { page_path, menu_name, hint } }`
- 步骤 `data_meta`：`naming_hint`、`provides`（prepare 步骤产出 key 列表）、`checks`（check 步骤核对 key 列表）

## 3. 新插件现有架构与扩展点

### 3.1 现状

- 数据目录：`<workspace>/.dsh-touchstone/`，现有 `project.json`、`sync.json`、`bizlines/<bizlineId>.json`、`versions/<bizlineId>/vN.json`、`runs/<runId>/`（见 `src/store.js`）。
- 业务线模型：`createBizline` 元信息仅 `id/name/domain/description/dependencies/criteria/cleanup/prerequisites/createdAt/updatedAt/activeVersion/latestVersion/impacted/lastRun`（`src/store.js:215-262`）。
- 步骤归一化：`normalizeSteps` 只保留 `STEP_STRING_FIELDS = ['title','goal','menu_name','entry_name','button_name','description','expected']` + `stage` + `data_meta` + `exec`（`src/store.js:97-133`）。**`page_path` 与 `material_ids` 会被丢弃**；R01 迁移时只能把 `page_path` 放进 `data_meta.page_path`，界面的 `StepList`/`StepEditor` 也不展示。
- 版本模型：`applySteps` 写入即生成 `proposed` 新版本，`activateVersion` 切换生效，`dismissVersion` 忽略（`src/store.js:264-330`）。
- 执行：`startRun`/`executeRun`（`src/runner.js:147-360`）；终端通道直接 `ctx.shell.execute`；会话通道调用 `buildStepPrompt`（`src/analysis.js:139-157`）后走 `runAgentTurn`，并把「步骤提示词 + 模型回复 + 工具调用」写入 `runs/<runId>/evidence/*.md`（`src/runner.js:297-302`）。
- 自愈/Git：`buildHealPrompt`（`src/analysis.js:159-188`）、`buildGitImpactPrompt`（`src/analysis.js:190-222`）；`src/git.js` 只用提交信息、diff 与步骤文字做影响分析。
- API：`src/api.js:187-303` 仅注册业务线/版本/运行/Git/工作区接口，无配置接口。
- 聊天工具：`src/tools.js` 13 个 `touchstone_*` 工具（`src/constants.js` 的 `TOOL_NAMES`），无配置读取工具。
- 界面：`src/client/index.jsx` 一个主面板，页签为「业务线 / 待启用版本 / 运行记录」；无项目配置入口。
- 产品设计口径：`docs/product-design.md` 第 9 节「快插快用：无需账号、令牌或外部服务配置」——补齐配置中心时需要调整为「可零配置使用业务线管理，配置按需填写并用于运行」。

### 3.2 扩展点

| 模块 | 改动方式 |
| --- | --- |
| `src/store.js` | 新增配置读写模块（或拆 `src/config-store.js`），复用 `withLock`/`writeJsonAtomic`；`normalizeSteps` 增加 `page_path`、`material_ids`；业务线元信息增加 `code/enabled/sortOrder/domainCode/prerequisites` 归一化 |
| `src/api.js` | 新增 `/api/touchstone/config/*` 与菜单同步、素材上传/下载路由；`/overview` 增加配置摘要与运行前置检查结果 |
| `src/runner.js` + `src/analysis.js` | `startRun` 前做配置就绪检查；`executeRun` 组装 `runContext` 传给 `buildStepPrompt`；证据与提示词脱敏（不含密码）；运行记录保存配置快照（不含密钥） |
| `src/tools.js` + `src/commands` | 新增只读配置工具（环境/账号摘要/素材/菜单查询）与 `/touchstone-menu-sync` 等人工命令 |
| `src/client/index.jsx` + `style.css` | 新增「项目配置」页签与四个子页；业务线列表/详情增加启停、回收站、域、页面地址选择器、素材多选、前置数据编辑 |
| `scripts/` | 新增旧平台迁移脚本（Python 3 标准库读 SQLite 写工作区 JSON，可选解密密码） |
| `.gitignore` | 本地密钥文件（如启用回退方案）加入忽略，避免测试账号密码进入 Git |

## 4. 目标设计：本地数据文件

### 4.1 布局

```
<workspace>/.dsh-touchstone/
├── project.json                     # 现有：settings + 新增 meta（项目名、说明、apiPrefix、loginModeHints 等）
├── sync.json                        # 现有：Git 同步点
├── config/
│   ├── environments.json            # 被测地址（PC/H5）
│   ├── accounts.json                # 测试账号本（不含明文密码，仅 passwordRef）
│   ├── materials.json               # 测试素材元数据（文件在 materials/<id>/）
│   └── domains.json                 # 业务域（code/name/sortOrder）
├── menus.json                       # 项目菜单页 + 最近同步状态 + 匹配统计
├── materials/
│   └── <materialId>/<storedName>    # 素材实体文件（是否随 Git 提交见第 10 节）
├── secrets.local.json               # 可选回退：仅本地、不入 Git（推荐走 dsh credentials）
├── bizlines/<bizlineId>.json        # 元信息（新增 code/enabled/sortOrder/prerequisites 结构化）
├── versions/<bizlineId>/vN.json     # 步骤（新增 page_path/material_ids，data_meta 保留）
└── runs/<runId>/                    # 运行记录、报告、证据
```

### 4.2 文件 Schema

**config/environments.json**

```json
{
  "version": 1,
  "items": [
    {
      "id": "env_1a2b3c4d5e",
      "legacyId": 1,
      "name": "测试环境（PC）· example.com",
      "kind": "pc",
      "baseUrl": "https://example.com/",
      "description": "PC 入口 /，H5 入口 /h5/，接口前缀 /prod-api；进 /#/login 前需预置 localStorage.loginMode='local'。",
      "isActive": true,
      "createdAt": "2026-12-28T00:00:00.000Z",
      "updatedAt": "2026-12-28T00:00:00.000Z"
    }
  ]
}
```

- `kind` 仅 `pc | h5`；选择规则沿用旧平台：启用中 `kind=pc` 且 `baseUrl` 非空优先，否则取任一启用且有地址的环境。

**config/accounts.json**

```json
{
  "version": 1,
  "items": [
    {
      "id": "acc_admin",
      "legacyId": 1,
      "roleLabel": "管理员（admin）",
      "username": "admin",
      "passwordRef": "TOUCHSTONE_ACCOUNT_ACC_ADMIN_PASSWORD",
      "hasPassword": true,
      "note": "测试环境共用账号；密码错 5 次锁号 10 分钟，凭据失败立即停止不重试。",
      "isActive": true,
      "createdAt": "2026-12-28T00:00:00.000Z",
      "updatedAt": "2026-12-28T00:00:00.000Z"
    }
  ]
}
```

- 明文密码不落 `accounts.json`。写入密码时宿主解析为 dsh credentials（`ctx.credentials.set(passwordRef, value)`，存 `~/.dsh/.credentials.yaml`，0600，不在工作区）或环境变量；读接口只返回 `hasPassword` 与脱敏提示，绝不回传明文。
- `passwordRef` 生成规则：`TOUCHSTONE_ACCOUNT_<ID 大写去非字母数字>_PASSWORD`，满足 dsh credentials 的 `[A-Za-z_][A-Za-z0-9_]*` 引用名约束。
- 若 dsh credentials 服务不可用，回退到 `.dsh-touchstone/secrets.local.json`（0600，加入 `.gitignore`）；界面标明「仅本机可用，不随 Git 共享」。

**config/materials.json**

```json
{
  "version": 1,
  "items": [
    {
      "id": "mat_0001",
      "legacyId": 1,
      "name": "AIP 离线接收样包",
      "usageDesc": "电子档案接收-离线接收上传 AIP 样包（1 案卷 + 2 卷内 + 5 文档）。",
      "fileName": "AIP_A001_XZ_20261103_0001.zip",
      "uploadFileName": "",
      "mime": "application/x-zip-compressed",
      "size": 3734918,
      "sha256": "…",
      "storedPath": "materials/mat_0001/AIP_A001_XZ_20261103_0001.zip",
      "source": "legacy_import",
      "createdAt": "2026-12-28T00:00:00.000Z"
    }
  ]
}
```

- 文件下载接口需校验 `storedPath` 必须落在 `.dsh-touchstone/materials/` 内（防路径穿越），响应头带 `CSP: sandbox`、`X-Content-Type-Options: nosniff`（对齐旧平台）。

**menus.json**

```json
{
  "version": 1,
  "apiPath": "/prod-api/system/menu/list",
  "sync": {
    "status": "idle|syncing|done|failed",
    "stage": "完成",
    "message": "已匹配 258 个步骤页面地址",
    "startedAt": null,
    "syncedAt": "2026-12-24T02:33:23.758Z",
    "sourceAccount": "admin",
    "menuCount": 99,
    "matchedRule": 249,
    "matchedAi": 9,
    "unmatched": 104,
    "totalSteps": 362,
    "boundSteps": 258
  },
  "items": [
    {
      "id": "menu_0001",
      "legacyId": 1,
      "name": "归档任务",
      "routePath": "/task1/list",
      "component": "rp/collection/task/list/index",
      "menuChain": "任务 / 归档任务",
      "isHidden": false,
      "sortOrder": 0
    }
  ]
}
```

**config/domains.json**

```json
{ "version": 1, "items": [ { "code": "A", "name": "用户与权限（系统管理）", "sortOrder": 0, "description": "" } ] }
```

**project.json（扩展）**

```json
{
  "version": 1,
  "createdAt": "…",
  "updatedAt": "…",
  "settings": { "runConcurrency": 1, "stepTimeoutMs": 300000, "healEnabled": true, "maxHealPerRun": 1 },
  "meta": {
    "name": "湖南中烟数字档案管理平台",
    "description": "",
    "apiPrefix": "/prod-api",
    "menuApiPath": "/prod-api/system/menu/list",
    "loginModeHints": { "pc": "localStorage.loginMode='local'", "h5": "localStorage['h5:loginMode']='local'" }
  }
}
```

### 4.3 步骤与业务线字段扩展

步骤新增顶层字段（`normalizeSteps` / `diffSteps` / `STEP_PARAM_SCHEMA` / 自愈 `mergeHealChanges` 同步支持）：

- `page_path: string`：站内路由或完整 URL；旧的 `data_meta.page_path` 在迁移与读取时提升到顶层（保留向后兼容读取）。
- `material_ids: string[]`：绑定素材 id（`mat_…`）；旧数字 id 迁移映射为 `mat_<4位旧id>`，找不到的记入迁移警告并丢弃。
- `data_meta`：保留 `naming_hint`、`provides`、`checks` 约定（与旧平台一致）。

业务线元信息新增/强化：

- `code`：业务编号（如 `R01`），创建时可自动生成（`R{序号}`），迁移保留原值。
- `enabled`：启停开关（默认 `true`）；停用后禁止发起运行，界面灰显。
- `sortOrder`：域内排序。
- `domain`（显示名）+ `domainCode`：关联 `config/domains.json`。
- `prerequisites`：按旧平台结构归一化 `{ key, label, kind, strategy, required, where_to_add }`；阶段校验：prepare 必须排 check/test 之前、check 必须排 test 之前，且 `data_meta.provides/checks` 引用的 key 必须已声明（移植 `validate_step_stages`）。
- 软删除：元信息增加 `deletedAt/deletedBy`；列表默认过滤，回收站可恢复；删除不删 `versions/` 与 `runs/`。

## 5. 接口设计（`/api/touchstone/config/*`）

沿用现有 `connection.fetch.register` 精确路由模式（`src/api.js:299-315`），所有接口带 `workspaceId`，返回 `{ ok, ... }` / `{ ok:false, error:{ code, message } }`；错误码复用 `StoreError` 风格（`INVALID/NOT_FOUND/...`）。

| 方法与路径 | 说明 | 返回/约束 |
| --- | --- | --- |
| `GET /api/touchstone/config/environments` | 列被测地址 | `items[]` |
| `POST /api/touchstone/config/environments` | 新增（校验 `kind`、`baseUrl` 为 http/https） | 新 item |
| `POST /api/touchstone/config/environments/update` | 修改（含 `isActive` 启停） | 更新后 item |
| `POST /api/touchstone/config/environments/delete` | 删除（运行中引用不阻止，仅配置层面移除） | `{ deleted:true }` |
| `GET /api/touchstone/config/accounts` | 列账号（脱敏） | 只返回 `roleLabel/username/hasPassword/note/isActive`，**绝不返回明文** |
| `POST /api/touchstone/config/accounts` | 新增（`password` 仅写） | 写入 `passwordRef` + credentials/local secrets |
| `POST /api/touchstone/config/accounts/update` | 修改（`password` 为空保持原密码，对齐旧平台） | |
| `POST /api/touchstone/config/accounts/delete` | 删除（同时清理对应 passwordRef） | |
| `GET /api/touchstone/config/materials` | 列表 + 关键词搜索（name/usageDesc/fileName） | `items,total` |
| `POST /api/touchstone/config/materials` | 上传：`JSON { name, usageDesc, uploadFilename, fileName, mime, contentBase64 }`（dsh 接口 requestBody 为 buffered，Base64 最稳妥；单文件上限 100 MB） | 写入文件 + `materials.json`，计算 sha256 |
| `GET /api/touchstone/config/materials/file?id=` | 下载/预览（`CSP: sandbox`、`nosniff`） | 二进制 |
| `POST /api/touchstone/config/materials/delete` | 删除（把引用它的步骤从 `material_ids` 移除并生成待启用版本？见下） | 有引用时返回 `referencedBy` 需 `force:true` |
| `GET /api/touchstone/config/menus` | 菜单列表 + 搜索 + 同步状态 + `summary`（菜单数、步骤绑定数、stale 步骤列表，对齐旧 `GET /menus`） | `items, total, page, pageSize, sync, summary` |
| `POST /api/touchstone/config/menus/sync` | 触发菜单同步（`accountId?`、`apiPath?`）；后台任务执行，立即返回 `{ sync }` | 互斥：进行中返回 409 |
| `POST /api/touchstone/config/menus/import` | 手动导入菜单树/扁平菜单 JSON（Playwright 不可用时的降级） | 写入 `menus.json` |
| `POST /api/touchstone/config/menus/apply-matches` | 将匹配/手工选择的 `page_path` 写回步骤（生成待启用版本，source=`menu_sync`，默认不自动生效） | 新版本号 + diff |
| `POST /api/touchstone/config/domains` 系列 | 域增删改排序（P2） | |

`/api/touchstone/overview` 扩展返回：

```json
"config": {
  "environments": { "total": 2, "activePc": { "id": "env_…", "name": "…", "baseUrl": "…" } },
  "accounts": { "total": 8, "active": 8, "withoutPassword": 0 },
  "materials": { "total": 55 },
  "menus": { "syncedAt": "…", "menuCount": 99, "staleCount": 3 },
  "runReady": { "ok": false, "issues": ["请先在项目配置中填写启用的被测地址"] }
}
```

业务线接口扩展：

| 方法与路径 | 说明 |
| --- | --- |
| `POST /api/touchstone/bizline/update`（扩展现有 `/bizline/meta`） | 支持 `code/domain/domainCode/enabled/sortOrder/prerequisites/dependencies/criteria/cleanup/description` |
| `POST /api/touchstone/bizline/enable` | 启停（不改版本号，对齐旧平台 `PATCH /enabled`） |
| `POST /api/touchstone/bizline/delete` | 移入回收站（软删） |
| `POST /api/touchstone/bizline/restore` | 从回收站恢复 |
| `GET /api/touchstone/bizlines/recycle` | 回收站列表 |
| `POST /api/touchstone/bizline/rewrite-steps` | AI 按目标/验收语义改写步骤，返回预览（不直接写入），用户确认后再走 `applySteps`（P2） |
| `POST /api/touchstone/bizline/restore-version` | 把旧版本重新设为生效（可复用 `activateVersion`，仅界面语义补齐） |

## 6. 运行上下文注入设计

### 6.1 配置读取与装配（`src/config-store.js`）

新增 `loadRunConfig(workspaceDir, { ctx })`：

1. 读 `config/environments.json`，按旧规则选一个启用环境（PC 优先），得到 `baseUrl`、`envName`、`envId`。
2. 读 `config/accounts.json`，仅取启用账号的 `roleLabel/username/note/id`（**不含密码**）。
3. 读 `config/materials.json`，返回全部素材元数据 + `storedPath` 绝对路径。
4. 读 `menus.json`，得到菜单页列表与同步状态（按需裁剪给提示词）。
5. 读业务线元信息与当前版本步骤。

装配后结构：

```js
runContext = {
  environment: { id, name, baseUrl, kind },
  accounts: [{ id, roleLabel, username, note }],        // 无密码
  materials: [{ id, name, usageDesc, fileName, uploadFileName, mime, size, localPath }],
  menus: { syncedAt, apiPath, items: [...] },
  bizline: { code, name, criteria, dependencies, cleanup, prerequisites },
  steps: [{ ...step, pageUrl }],                        // 通过 buildPageUrl 计算
}
```

`buildPageUrl(baseUrl, pagePath)` 直接移植旧平台规则（`serializers.py:15-36`）：完整 URL 原样；`#/` 拼到 `base/`；普通 `/path` 拼成 `base/#/path`（若 path 自带 `#/` 则拼到站点 origin）；空则返回空。

### 6.2 `buildStepPrompt` 扩展（`src/analysis.js:139`）

在现有业务线/步骤/工作目录基础上追加以下块（每块设字数上限，避免撑爆上下文）：

- **被测站点**：`环境：<envName>，地址：<baseUrl>`；若步骤有 `page_url` 则给「对应页面地址：<page_url>（如果当前不在该页面，可直接打开，无需逐级点菜单）」。
- **业务线约束**：`走通判据 criteria`、`前置依赖 dependencies`、`清理约定 cleanup`。
- **前置数据**：按 `prerequisites` 列出 key/label/位置提示；根据步骤 `stage` 与 `data_meta` 追加旧平台同款阶段约定（prepare 只造数且保留、check 只读、test 受保护数据不可删）。
- **测试账号**：只列「角色 + 用户名 + 备注」，并注明「密码不可见，由登录辅助/人工代填；凭据类失败立即停止不重试」。
- **素材**：
  - 步骤绑定 `material_ids`：列出 `id、名称、上传时文件名、本地绝对路径`，并提示优先使用绑定素材；
  - 未绑定且步骤文案命中上传关键词（「上传/导入/附件/素材/样本/样包/接收单/xlsx/csv…」）：按旧平台 `material_matches_step` 思路做关键词匹配后列出候选，零命中则给出全量清单（最多 20 条）。
- **安全红线**：沿用「禁止把凭据写入脚本/日志/任务留痕」「不得删除共享环境中全局数据」等约束（可从旧平台提炼精简版）。

`buildHealPrompt` 同步补充：当前环境对应 `environment` 与 `baseUrl`（便于区分 `environment_issue` 与 `product_bug`），但不传账号密码。

`buildGitImpactPrompt`（P2）：补充菜单映射摘要（`routePath ↔ component ↔ menuChain`）与步骤的 `menu_name/page_path`，提升受影响业务线匹配准确度，减少只按中文标题猜测。

### 6.3 运行前检查

`startRun` 之前调用 `checkRunReadiness(workspaceDir)`：

- 硬性：存在启用的被测地址且 `baseUrl` 合法（否则 `INVALID`，提示去「项目配置 → 被测地址」）。
- 警告但不阻塞：无启用账号（若步骤文案含登录/登录页/权限类关键词则升级为需要确认）、菜单未同步、步骤 `page_path` 在菜单中已失效（stale）、绑定素材不存在。
- 步骤校验：阶段顺序与前置 key 引用（与 `applySteps` 写入时同一套校验）。
- 面板顶部在 `runReady.ok === false` 时显示横幅与「去配置」按钮；发起运行按钮禁用并显示原因。

### 6.4 证据与记录脱敏

- 会话证据文件 `runs/<runId>/evidence/*.md` 中包含提示词，因此**提示词中不得出现密码**；写入前对 `passwordRef`/`password` 等键做兜底脱敏。
- `run.json` 记录 `configSnapshot: { envId, envName, baseUrl, accountRoles, materialIds, menuSyncedAt }`（仅元数据），用于报告追溯。
- 报告 `report.md/html` 增加被测环境与素材摘要行。

## 7. 界面设计（`src/client/index.jsx`）

主面板页签增加第四个「项目配置」，内部子页签（或左侧二级导航）：

| 子页 | 核心交互 |
| --- | --- |
| 被测地址 | 列表（名称/类型 PC·H5/地址/启用开关/描述）、新增/编辑/删除、「打开站点」链接、设为默认（决定 PC 优先规则） |
| 测试账号本 | 列表（角色、用户名、密码状态「已设置/未设置」、备注、启用开关）、新增/编辑（密码输入框仅写，不回显）、删除确认；说明文案提示密码只存 dsh 凭据，不进 Git |
| 测试素材库 | 搜索、上传（选择文件 + 名称/用途/上传时文件名）、大小/MIME 展示、在线预览/下载、删除（被引用时提示引用业务线并需确认） |
| 项目菜单 | 同步状态卡片（状态/阶段/账号/菜单数/规则+AI 匹配数/未匹配数/时间）、选择账号与菜单接口路径后点「同步菜单」、菜单表格（菜单链/名称/路由/组件/隐藏）、搜索分页、stale 步骤提示列表、手动导入入口（P1 降级） |

业务线维护增强（P2）：

- 左侧列表：按 `domains.json` 排序分组；业务线项显示编号 `code`、启停状态；顶部增加「回收站（N）」入口。
- 详情页：启停开关、编辑元信息（编号/域/判据/依赖/清理/前置数据表格编辑）、移入回收站/恢复。
- 步骤编辑器：新增「页面地址」输入 + 从已同步菜单选择（下拉按菜单链分组）；「上传素材」多选（来自素材库，展示文件名与用途）；阶段选择保留并做前置引用校验提示。
- 版本区：「恢复为生效」按钮语义补齐；来源标签新增 `menu_sync`。
- 「让 AI 修改」入口保留；P2 可选加「AI 改写步骤」（对齐旧平台 rewrite-steps，先预览后替换）。

## 8. 聊天工具、命令与技能扩展

新增只读/低风险工具（加入 `TOOL_NAMES`、`TOOLS` 卡片标题、`GUIDE_TEXT`、内置技能）：

- `touchstone_config_summary`：项目配置概览（启用环境、账号角色与用户名、素材数、菜单同步状态、运行就绪问题），永不返回密码。
- `touchstone_environment_list` / `touchstone_account_list` / `touchstone_material_list` / `touchstone_menu_list`：按需查询，支持关键词。
- `touchstone_menu_sync`：触发菜单同步（写操作；说明「人工触发」，或仅提供命令更稳妥）。

人工命令：

- `/touchstone-menu-sync [账号ID] [接口路径]`：触发菜单同步并汇报结果。
- `/touchstone-config`：打印配置摘要与缺失项（类似 `/touchstone-status`）。

内置技能 `SKILL_CONTENT` 补充：步骤可引用 `page_path`、`material_ids`、前置数据；修改这些字段同样走 `touchstone_bizline_get` → `touchstone_bizline_apply_steps` 流程；素材/账号/环境只能通过配置工具读取，不可编造。

## 9. 旧数据迁移方案

新增 `scripts/migrate_legacy_touchstone.py`（Python 3 标准库 `sqlite3/json/shutil/hashlib`；仅在迁移账号密码时需要 `cryptography`）：

参数：

```
--db <legacy-touchstone>\backend\test_platform.db
--materials-root <legacy-touchstone>\backend\data\materials
--workspace <frontend-workspace>
--project-id 1
--lines all | R01,R02   # 默认 all（60 条），可先只迁 R01 验证
--accounts metadata|passwords   # 默认 metadata（只迁角色/用户名/备注）
--secret-key-env ...             # 仅 passwords 模式：旧平台 JWT_SECRET（也可 --secret-key）
```

映射规则：

| 旧对象 | 新位置 | 说明 |
| --- | --- | --- |
| `test_environments` | `config/environments.json` | 保留 `legacyId`，`is_active→isActive` |
| `test_accounts` | `config/accounts.json` + credentials | 默认不迁密码；`--accounts passwords` 时按旧 Fernet 解密，经 `ctx.credentials` 或本地脚本写入 `passwordRef`（脚本只产出待导入的 `secrets.local.json`，不写明文日志） |
| `test_materials` + 文件 | `config/materials.json` + `materials/<id>/` | 复制文件、算 sha256；旧 `file_path` 丢失时记警告 |
| `project_menu_pages` | `menus.json` | 同时写入 `project.config.menu_sync` 统计与 `menu_api_path` |
| `business_domains` | `config/domains.json` | 保留 code/name/sortOrder |
| `business_lines` | `bizlines/bl_legacy_<id>.json` + `versions/.../v1.json`（active） | 保留 `code/enabled/sortOrder/prerequisites/description/criteria/dependencies/cleanup`；软删行写入 `deletedAt` 或跳过（参数控制） |
| `business_line_steps` | v1 步骤数组 | `page_path` 提升为顶层字段；`material_id/material_ids` 映射 `mat_<4位id>`；`stage/data_meta` 原样；`exec.kind=session` |
| `project` | `project.json.meta` | 迁 `name/description`、`api_prefix→apiPrefix`、`menu_api_path`、`login_mode→loginModeHints` |

迁移后校验（脚本自动输出报告）：

- 字段逐项对比（同 R01 校验方式）：title/goal/menu_name/entry_name/button_name/description/expected/page_path/stage/data_meta 完全一致；
- 引用完整性：步骤 `material_ids` 全部能在 `materials.json` 找到；`prerequisites` key 与 `data_meta.provides/checks` 对应；
- 计数对账：环境/启用账号/素材/菜单/业务线/步骤数量与旧库一致；
- 修正已迁移 R01：把 `data_meta.page_path` 提升到顶层 `page_path`（或由迁移脚本重新生成 R01）。

## 10. 分期计划与验收标准

### P0 配置底座与数据迁移（建议先做）

交付：

1. `src/config-store.js`：配置读写、校验、`buildPageUrl`、prerequisites/stage 校验、素材文件存取与 sha256；`src/store.js` 扩展 `page_path/material_ids` 与业务线启停/软删字段。
2. `src/api.js`：第 5 节全部配置接口与 overview 扩展；`/api/touchstone/config/materials/file` 安全下载。
3. `src/client/index.jsx`：主面板新增「项目配置」页签 + 4 个子页（被测地址/测试账号本/测试素材库/项目菜单），`overview.config` 缺失提示横幅。
4. 迁移脚本 + 账号密码安全存储（dsh credentials 优先，本地回退）。
5. `.gitignore` 增加 `secrets.local.json` 等本地密钥文件。

验收：

- 旧库项目 1 的 2 个启用环境、8 个启用账号、55 个素材（9.9 MB）、99 个菜单页、60 条业务线 / 550 步骤完整迁入并可读；计数与字段抽检一致（至少全量校验 R01/R02/R23 与全部步骤文本字段）。
- 界面可完成：环境增删改启停、账号增删改（重启后密码状态保持、接口与日志均无明文）、素材上传/搜索/下载/删除、菜单列表搜索与状态查看。
- 构建通过：`pnpm run build`；API 冒烟与 store 单测覆盖新增函数。

### P1 运行上下文注入与菜单同步

交付：

1. `loadRunConfig` + `buildStepPrompt`/`buildHealPrompt` 注入（第 6 节），`startRun` 前 `checkRunReadiness`，证据脱敏与 `configSnapshot`，报告补充环境/素材摘要。
2. 菜单同步：Playwright 登录抓取 RuoYi 菜单树 + 规则/AI 匹配 + stale 统计 + `apply-matches` 生成待启用版本（source=`menu_sync`）；手动导入降级；`/touchstone-menu-sync`、`/touchstone-config` 与新增只读工具。
3. 业务线详情展示 `page_path` 与绑定素材（只读即可，编辑器增强放 P2 或并行）。

验收：

- mock/真实模型下，步骤提示词包含 baseUrl、page_url、业务线判据/前置数据、账号角色与用户名、绑定素材路径；证据与 run.json 不出现密码。
- 缺被测地址时发起运行被拒并给出可操作提示；补齐后可运行。
- 菜单同步产出 99 条菜单、统计与旧平台同量级，匹配结果落盘为待启用版本而不自动生效。
- 相关单测与构建通过。

### P2 业务线维护增强与联动

交付：

1. 业务线：启停、回收站/恢复、域管理排序、前置数据编辑、`validate_step_stages` 写入校验、页面地址菜单选择器、素材多选、来源 `menu_sync` 标签、版本恢复入口。
2. AI 改写步骤（预览后替换）。
3. `buildGitImpactPrompt` 增加菜单/路由映射；Git 同步对含 `page_path` 变更的步骤给出更准确影响分析。
4. （可选）账号凭据代填机制落地（见 11 节决策 1）。

验收：

- 旧平台「业务线维护」核心动作（新建/编辑/启停/回收站/恢复/前置数据/页面地址/素材绑定/版本恢复）在新面板可用，并经手工浏览器验证。
- Git 影响分析在构造提交样例上能按路由命中对应业务线。

## 11. 风险与待决策问题

1. **测试账号密码存储与代填（必须拍板）**
   - 设计推荐：`accounts.json` 只存角色/用户名/`passwordRef`，密文交由 dsh credentials（`ctx.credentials`，本机 0600、不随 Git）；会话提示词与证据永不出现密码。
   - 难点：新插件不内置浏览器执行器（产品设计明确不内置）；旧平台靠自研执行器 `fill_account` 代填密码。新插件要自动登录，需选：① 复用本机 Playwright（插件新增依赖并宿主侧登录，模型不接触密码）；② 通过 dsh 电脑操作/浏览器能力或 MCP 做受限代填工具；③ 不自动填密，只提供角色/用户名，由用户预先登录或手动输入。
   - 另：旧平台密码可用旧 `JWT_SECRET` 解密迁移，但这意味着新环境需持有旧密钥；默认建议只迁元数据，密码由用户在配置界面重新录入。
2. **菜单同步的执行方式与依赖**
   - 旧平台依赖后端 Python Playwright + 自动登录 + 模型辅助匹配。新插件是 Node 插件，运行在 dsh 进程内。
   - 备选：① 插件声明 Playwright（Node）依赖，宿主进程内完成登录/抓取；② 通过 dsh 会话/浏览器 MCP 执行抓取（模型参与页面操作，稳定性与密钥暴露需评估）；③ 只提供「手动导入菜单 JSON」+ 粘贴 token 的轻量接口；④ 插件调用已安装的 `playwright-cli`/外部脚本。
   - 建议 P1 先实现 ① + ③ 降级；若 Node Playwright 安装/体积不可接受，则退回 ③ + ④。
3. **素材二进制是否随 Git**
   - 旧库 55 个素材约 9.9 MB，放 `.dsh-touchstone/materials/` 随 Git 可行但会使仓库变大；若后续素材增长，建议改为 `.gitignore` 本地存储或 Git LFS，并在配置界面标明「不随 Git 共享」。
   - 需确认默认策略（推荐：默认随 Git 提交，超阈值或用户关闭时本地存储）。
4. **迁移范围**
   - 是否一次迁全部 60 条业务线（含 2 条回收站）与 550 步骤，还是先 R01/R02 验证后全量；是否保留旧业务线编号作为 `code`。
   - 旧平台 `business_line_snapshots` 历史版本是否迁入（当前样例 R01 无快照；全量迁移建议只迁当前生效步骤为 v1，历史不回放，或按快照生成 vN 并标 archived）。
5. **旧平台口令备注里的环境约定**（如 `localStorage.loginMode='local'`、H5 `h5:loginMode`、菜单安全红线）需作为配置文本迁入 `project.meta.loginModeHints` 与提示词，避免丢业务知识。
6. **兼容性**：`page_path` 提升为顶层后，需要读取兼容旧的 `data_meta.page_path`（已迁移的 R01 兼容）；步骤 `diffSteps`/自愈合并白名单需同步加入新字段，避免自愈时丢失绑定关系。

## 12. 附录

### 12.1 旧平台配置相关 API 清单

- 被测地址：`GET/POST /api/v1/config/environments`、`PUT/DELETE /api/v1/config/environments/{id}`
- 测试账号本：`GET/POST /api/v1/config/accounts`、`PUT/DELETE /api/v1/config/accounts/{id}`
- 测试素材库：`GET/POST /api/v1/config/materials`、`GET /api/v1/config/materials/{id}/file`、`DELETE /api/v1/config/materials/{id}`
- 项目菜单：`POST /api/v1/menus/sync`、`GET /api/v1/menus`
- 业务线维护：`POST/GET/PUT/DELETE /api/v1/business-lines*`、`PATCH /api/v1/business-lines/{id}/enabled`、`POST /api/v1/business-lines/{id}/rewrite-steps`、`POST /api/v1/business-lines/{id}/restore/{version}`、`GET /api/v1/business-lines/recycle`、`POST /api/v1/business-lines/{id}/recover`、待启用建议 `pending-upgrades` 系列

### 12.2 旧项目配置样例（项目 1）

`repo_path=<frontend-workspace>`、`h5_repo=…-h5`、`backend_repo=<backend-repo>`、`test_site=https://example.com/`、`h5_site=https://example.com/h5/`、`api_prefix=/prod-api`、`login_mode=local`、`menu_api_path=/prod-api/system/menu/list`；最近一次菜单同步：99 个菜单页、规则匹配 249、AI 匹配 9、未匹配 104、步骤绑定 258/362。

### 12.3 本轮未做的事项

- 未修改插件源码、未改动已迁入的 R01 数据、未在业务线里实际执行测试运行。
- 设计评审通过后按第 10 节 P0 → P1 → P2 推进，并在动手前先确认第 11 节的三个决策。

## 13. 评审决策记录（grill-me 定稿）

> 2026-12-28 逐项追问确认。以下决定覆盖前文方案中不一致的默认建议。

### 13.1 取舍标准与范围

- 首要标准：**先补齐配置中心使用面**（数据 + CRUD 界面 + 自动菜单同步），随后 P1 运行注入、P2 业务线维护增强一并纳入本轮。
- 配置中心入口：试金石主面板新增「项目配置」页签（被测地址 / 测试账号本 / 测试素材库 / 项目菜单 / 业务域 / 项目规则库）。
- 四个配置页签全部做完整 CRUD，含菜单自动同步。
- 项目规则库纳入：迁 6 条规则 + 7 条修订历史；支持 CRUD、启停、trigger（always_on / keywords）与关键词编辑，修改追加修订；按旧逻辑注入提示词（always_on 常驻 + 关键词命中步骤文本）。
- 明确放弃的旧配置：推送/发布集成、LLM 模型设置、操作日志查看、项目成员、快捷命令。
- 数据迁移范围：项目 1 全量（2 环境、8 账号、55 素材、99 菜单、12 域、6 规则 + 7 修订、62 条业务线（60 生效 + 2 回收站）、382 步骤），并把已迁 R01 的 `data_meta.page_path` 提升为顶层 `page_path`。

### 13.2 关键设计决定

- **账号密码存储**：不用 dsh credentials；密码写入工作区旁 `.dsh-touchstone/secrets.local.json`（`.gitignore` 忽略、仅本地 0600）。迁移脚本用旧平台 `JWT_SECRET` 解密项目 1 的 8 条启用账号密码写入该文件。
- **密码使用（测试用途）**：允许明文密码进入运行提示词；证据文件 `evidence/*.md`、`run.json`、报告**不做脱敏**，全部明文。
- **账号注入**：每个会话步骤提示词全量注入全部启用账号（角色/用户名/密码/备注）。
- **素材存储**：素材文件不入 Git（`materials/` 本地保存）；`materials.json` 元数据随 Git；克隆后文件缺失时界面提示。
- **菜单同步**：用 dsh 能力完成登录——由 dsh 会话（CUA/浏览器工具）打开被测站点、按配置账号登录并回传 token，插件代码负责 HTTP 调用 `/prod-api/system/menu/list`、RuoYi 菜单树扁平化、规则 + AI 匹配、落盘；不引入独立 Node Playwright 依赖，也不另起 Python Playwright 进程。
- **菜单匹配回写**：规则/AI 匹配结果**直接原地写回业务线当前生效版本的 `page_path`**，不生成新版本号、不出现待启用版本；只在 `menus.json` 追加应用日志。
- **AI 改写步骤**：预览 diff → 用户确认 → 走 `applySteps` 生成待启用版本（来源 `ai_rewrite`），确认后仍需设为生效。
- **运行前检查**：缺启用的被测地址阻塞发起运行；缺账号、素材、菜单、stale 步骤只警告。
- **Git 影响分析**：提示词加入 `menus.json` 的 routePath/component/menuChain 与步骤 page_path/menu_name 摘要映射。
- **业务线维护增强（P2）全部补齐**：启停、回收站/恢复、域管理与排序、前置数据编辑、阶段校验、页面地址菜单选择器、素材多选、AI 改写、版本恢复入口。
- 菜单同步不做独立 Playwright 降级；如后续需要手动导入再单独立项。
