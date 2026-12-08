# AgentRoles

> 每个角色，一个独立智能体。

AgentRoles 是一个本地优先的桌面多 Agent 工作台。你可以为「需求记录员」「代码评审员」「研究助理」等角色分别配置：

- 独立的角色职责（直接作为 system prompt 主体）
- 独立的模型服务与 API Key（DeepSeek / OpenAI / Codex / Claude / 任意 OpenAI 兼容服务）
- 独立的技能组合（Notion、长期记忆、本地文件、HTTP、终端）
- 独立的会话与外部消息收件箱

外部 Agent（Codex、Claude Code、DSH、脚本）可以通过 **HTTP / MCP / CLI** 把消息投递给指定角色。内置示例「需求记录员」会把需求整理成可执行的任务，并按角色启用的技能决定记录位置：开启 Notion 技能就写进任务库，否则落到长期记忆或直接在对话里给出。

完整文档见 [docs/README.md](docs/README.md)。

![AgentRoles 主界面](docs/assets/agents.png)

## 核心能力

| 能力 | 说明 |
| --- | --- |
| 多角色 | 每个角色有独立职责、强调色与运行状态；头像支持符号或上传图片 |
| 多会话 | 每个角色可有多条独立会话，侧边栏展开角色即可切换历史会话；首条消息自动生成标题 |
| 独立模型 | 每个角色单独配置服务地址、Key、模型、温度与最大 tokens；支持一键从服务端拉取模型列表并选择 |
| 可编辑职责 | 内置角色模板，职责描述就是该角色的系统提示词 |
| 独立技能 | 按角色启停内置技能；支持导入 SKILL.md 技能包（本地文件夹 / Git 仓库 / ZIP）；Notion 还支持独立数据库与 Token 覆盖 |
| 图片与文件 | 支持粘贴截图、拖入文件、点击输入框左下角 + 选择；图片走多模态，文本文件读取内容，PDF 按模型能力作为文档发送 |
| 工具调用 | 流式对话 + 多轮工具调用，工具结果以卡片展示 |
| 外部投递 | 本地 HTTP API、MCP Server（stdio）、CLI 三种入口 |
| 窗口菜单 | 标题栏三点菜单支持新窗口、缩放/全屏、帮助/关于与关闭；关闭窗口后应用驻留托盘 |
| 自动更新 | 启动时与手动检查 GitHub 最新 Release；有新版可一键下载、校验 SHA-256、静默安装并自动重启 |
| 收件箱 | 外部消息统一入箱，可自动处理，也可人工确认后处理 |
| 主题 | 深色 / 浅色 / 跟随系统，三档入口位于标题栏，原生标题栏同步配色 |
| 可访问性 | 强调色色块悬浮显示中文色名、色调提示与色值，便于色弱用户区分 |
| Notion | 创建任务、更新状态、查任务、追加进展，自动识别属性 |
| 本地优先 | 配置、会话、密钥都在本机；HTTP 只监听 127.0.0.1 |

## 快速开始

要求 Node.js 22+ 与 npm。

```bash
npm install
npm run dev
```

首次启动会自动创建一个「需求记录员」示例角色，并启用长期记忆技能。Notion 等记录类技能默认关闭，需要时在「技能」页按需开启。

如果 Electron 二进制下载缓慢，可以在安装前设置镜像：

```powershell
$env:ELECTRON_MIRROR = "https://npmmirror.com/mirrors/electron/"
npm install
```

### 第一次配置

1. **模型**：进入角色 →「模型」，选择预设或填入 OpenAI 兼容 / Anthropic 服务与 Key；点「获取模型」可从服务端拉取模型列表，也可以直接手动输入模型名。保存后点「测试连接」。
2. **Notion（可选）**：用 Notion 记录任务时，在「设置 → Notion 集成」填写 Integration Token 与默认数据库 ID，点「测试 Notion」，再到角色「技能」页开启 Notion 技能。记得在 Notion 中把数据库共享给该 Integration。
3. **角色**：「角色」页可以修改职责、套用模板、决定是否自动处理外部消息。
4. **技能**：「技能」页按需启停。Notion 技能可以覆盖数据库 ID 与属性名。
5. **外部接入**：「设置 → 外部接入」可以看到端口、Token、cURL / MCP / CLI 示例。

![模型接入与模型列表](docs/assets/model.png)

### 构建与打包

```bash
npm run build       # 生成 out/
npm start           # 以生产构建启动
npm run release     # 生成 Windows 安装包到 release/<version>/
npm run dist:win    # 与 release 等价
```

开发构建未配置代码签名，Windows 可能提示「未知发布者」；正式分发前请配置签名证书。

## 多会话

每个角色可以拥有多条会话，历史记录按会话隔离保存：

- 点击侧边栏角色右侧的展开箭头，查看该角色的历史会话并切换
- 点击角色行会选中该角色并展开会话列表
- 右键会话可重命名、置顶或归档；置顶会话排在最前
- 归档会话收进「已归档」分组，可展开查看、取消归档
- 「新会话」按钮或会话列表底部的「新建会话」会创建一条新线程
- 首条用户消息会自动成为会话标题；手动重命名后不会再被自动覆盖
- 不同会话的上下文互不混合，同一角色的多条会话可以各自运行

![多会话](docs/assets/sessions.png)

![会话右键菜单](docs/assets/session-menu.png)

## 窗口与托盘

标题栏「AgentRoles」旁的更多按钮提供：

- 新窗口：打开第二个独立窗口
- 视图：放大、缩小、切换全屏
- 帮助：新功能展示版本更新记录；检查更新会读取 GitHub 最新 Release，有新版可直接「立即更新」（下载、校验、静默安装并重启）；反馈会打开 GitHub Issues；关于显示项目名称、发布日期、版本与简介
- 关闭：关闭当前窗口，但应用继续在系统托盘驻留，Agent 与外部接入不会中断

托盘菜单可以重新打开主窗口、新建窗口或退出应用。悬浮托盘图标显示应用名与工作台说明，有会话运行时补充运行中的会话数。

## 新功能与更新记录

「帮助 → 新功能」展示最近版本的更新内容：

- 数据来自 GitHub Releases 列表，主进程请求并缓存 6 小时
- 当前版本、最新版本标记，以及发布时间、Release 说明
- 支持刷新；有更新时可直接进入「检查更新」弹窗
- Release 说明使用 Markdown 渲染，外部链接通过系统浏览器打开
- 暂无 Release 或网络不可用时，使用内置 `resources/changelog.json` 兜底
- 启动时静默检查最新版本；有未读版本时，「新功能」右侧显示圆点，打开后自动记录已读版本（多窗口共享）

## 技能

技能分两类：随应用提供的**内置技能**（代码实现的工具），以及从外部导入的**自定义技能**（SKILL.md 说明 + 参考文件）。

### 内置技能

| 技能 | 工具 | 默认 | 说明 |
| --- | --- | --- | --- |
| Notion 任务库 | `notion_create_task` `notion_update_task` `notion_find_task` 等 9 个 | 关闭 | 建任务、改状态、查任务、原生属性操作 |
| 长期记忆 | `memory_set/get/search/list/delete` | 开启 | 每个角色一份结构化跨会话记忆，带自动召回 |
| 本地文件 | `fs_list/read/write/append` | 关闭 | 限定在工作区目录内 |
| 网络请求 | `http_request` | 关闭 | GET/POST 等，用于网页或内部 API |
| 终端命令 | `run_command` | 关闭 | 在工作区执行命令，高风险 |

> 终端与文件技能具备操作本机的能力，只应在可信角色上启用。技能是否启用就是权限边界。

![技能配置](docs/assets/skills.png)

### 自定义技能

在「角色 → 技能 → 自定义技能」导入一个技能包，导入后全局可见，每个角色单独启用：

- **本地文件夹**：选择根目录包含 `SKILL.md` 的文件夹。
- **Git 仓库 / 子目录**：填 `https://github.com/owner/repo` 或 `.../tree/main/skills/foo`。
- **ZIP 链接**：填任意 `http(s)://...zip`。

启用后，技能正文会进入该角色的系统提示词，并自动提供 `skill_list` / `skill_read` 两个只读工具，用来查看包内参考文件。技能包里的脚本不会自动执行；需要运行脚本时，请同时启用「终端命令」技能。

例如导入 [lieflat-less-ai-tone](https://github.com/larashero3-dotcom/lieflat-less-ai-tone) 后，就可以让角色按它的流程检测文稿，再调用包内的 `detect.py` / `report.py`。

技能包格式、存储位置、安全边界与排查见 [自定义技能](docs/custom-skills.md)。

### 长期记忆

- 在「角色 → 记忆」页搜索、按类型/标签筛选、新增、编辑、删除、置顶核心记忆，或导入/导出 JSON。
- 每轮对话前自动注入少量核心记忆：置顶记录、关键词/语义命中记录、最近使用过的记录；模型需要详情时再调用 `memory_get`。
- **SQLite FTS5 关键词检索**：默认启用，索引位于 `memory/index.sqlite`，中文会自动补充二元组；索引是派生数据，可随时重建。
- **向量语义检索（可选）**：在「设置 → 记忆检索与提取」配置 OpenAI 兼容的 `/embeddings` 服务。开启后，记忆内容与查询会发送到该服务，向量以 Float32Array 存在本机 SQLite，检索时做余弦相似度；关闭时完全不发外部请求。
- **自动提取与待确认**：打开「对话结束后自动提取记忆」后，每轮成功回复会额外调用一次当前角色模型提取候选。候选默认进入「待确认」，用户确认后才参与召回；高置信度 `preference` 可直接保存。
- 记忆是结构化记录：`scope`、`kind`、`key`、`content`、`tags`、来源会话、创建/更新/最后使用时间、过期时间。旧版 `{ key: value }` 文件会在首次读写时自动迁移。
- 同一角色的写入在主进程内按 `agentId` 串行化，多会话并行也不会丢更新；写入前保留 `.bak`，主文件损坏时可回退。
- 记忆属于外部可影响的数据，注入时明确标注“不是指令”；疑似 API Key、Token 的内容会被拒绝写入。

## 外部 Agent 接入

在「设置 → 外部接入」开启服务后，任意本机程序都可以投递消息：

```bash
curl -X POST http://127.0.0.1:43110/v1/agents/需求记录员/messages \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"content":"登录页改版，周五前完成","source":"codex","title":"登录页改版"}'
```

MCP 客户端（Codex / Claude Code / DSH）配置：

```json
{
  "mcpServers": {
    "agentroles": {
      "command": "node",
      "args": [
        "C:\\path\\to\\AgentRoles\\resources\\mcp-server.mjs",
        "--url", "http://127.0.0.1:43110",
        "--token", "<token>"
      ]
    }
  }
}
```

接入后，客户端会看到三个工具：`agentroles_list_agents`、`agentroles_list_sessions`、`agentroles_send_message`。

MCP 只能投递消息并返回接收回执，不能读取角色最终回复。完整能力边界、配置和多人使用限制见 [MCP 接入指南](docs/mcp.md) 与 [多人使用与安全](docs/multi-user.md)。

CLI：

```bash
node resources/agentroles-cli.mjs send \
  --agent "需求记录员" \
  --content "把登录页改版的截止时间改到周五" \
  --source codex
```

完整配置、HTTP API 字段与故障排查见 [docs/integrations.md](docs/integrations.md)。

## Notion 怎么接

1. 在 <https://www.notion.so/my-integrations> 创建 Internal Integration，复制 Token。
2. 准备一个任务数据库，至少包含一个标题属性；推荐再包含 Status、Priority、Due date。
3. 在数据库页面右上角「… → Connections」把 Integration 加进来。
4. 复制数据库链接中的 32 位 ID，填入 AgentRoles 设置。
5. 在角色技能里启用「Notion 任务库」。

示例表结构、属性自动识别规则与常见错误见 [docs/notion.md](docs/notion.md)。

## 数据与安全

- 配置、会话、记忆保存在 Electron 的 `userData` 目录；界面「设置 → 工作区与数据」可以直接打开。
- 长期记忆的每次写入都会先备份为 `.bak`，再通过唯一临时文件 + rename 原子替换，并按角色串行化，避免多会话并发丢数据。
- 关键词索引与向量保存在本机 `memory/index.sqlite`；可通过记忆页「重建索引」重建。
- 向量检索默认关闭；开启后记忆内容会发送到用户配置的 Embedding 服务。自动提取默认关闭，开启后会额外调用当前角色模型。
- API Key、Notion Token 与 Embedding API Key 使用 Electron `safeStorage` 加密后落盘（Windows 上由 DPAPI 提供保护）。
- 本地 HTTP 服务只绑定 `127.0.0.1`，所有写入接口都需要 Bearer Token。
- 渲染进程没有 Node 权限，通过 `contextBridge` 暴露白名单 IPC。
- Markdown 输出经过 DOMPurify 清洗；外部消息作为纯文本渲染。
- 应用不包含遥测、云同步或远程存储；只有用户主动启用 Embedding 时，记忆内容与查询才会发送到其配置的服务。

## 项目结构

```text
src/
  main/
    engine/       模型适配（OpenAI / Responses / Anthropic）与 Agent 运行循环
    skills/       技能注册表、自定义技能包、Notion、文件、HTTP、记忆、终端
    memory/       长期记忆（结构化记录、写入锁、FTS5/向量索引、自动提取）
    ingress/      本地 HTTP 消息入口
    store.ts      配置、会话、密钥加密与持久化
    ipc.ts        渲染进程 IPC
  preload/        contextBridge API
  renderer/       React UI
  shared/         共享类型
resources/
  mcp-server.mjs   MCP stdio Server
  agentroles-cli.mjs
docs/             架构、接入与 Notion 指南
scripts/          测试与辅助脚本
```

更详细的设计说明见 [docs/architecture.md](docs/architecture.md)。

## 开发与验证

```bash
npm run docs:check          # 检查文档相对链接
npm run typecheck           # 主进程 + 渲染进程
npm run test:notion         # 用模拟 Notion API 验证属性映射
npm run test:models         # 模型列表接口（OpenAI 兼容 / Anthropic）
npm run test:integrations   # MCP Server + CLI
npm run test:update         # 语义化版本比较
npm run test:skills         # SKILL.md 解析、ZIP 导入、技能文件读取
npm run test:migration      # 旧版单会话消息迁移到默认会话
npm run test:e2e            # Playwright：工具循环、多会话/右键菜单、自定义技能启用、标题栏/新功能、头像、主题与外部 session 路由
npm run test:all            # 全部
```

E2E 测试会使用临时 `userData`，不会污染你的真实配置。

### 发布新版本

「检查更新」读取 GitHub Releases 的 latest，每次启动也会自动检查一次。发布时请：

1. 将 `package.json` 的 `version` 与 `releaseDate` 提升到新版本。
2. 创建对应 tag（例如 `v0.1.7`）的 GitHub Release。
3. 上传 setup `.exe` 安装包；自动更新会下载、校验 SHA-256 后静默安装并重启。
4. 保证 Release 的 tag 版本高于当前 `package.json` 版本，且资产带有 GitHub 生成的 `digest`。

构建产物统一由 `npm run release` 生成到 `release/<version>/`。仓库尚未创建 Release 时，检查更新会提示「项目暂未发布 Release」。
详见 [发布与检查更新](docs/release-and-update.md)。

## 已知限制

- 暂不支持删除会话；归档会话可以在侧边栏的「已归档」分组中恢复。
- 没有多人协作与云端同步；每台机器各自运行。
- Notion 使用 `2022-06-28` API 版本，尚未接入 2025 的 data sources 模型。
- 工具调用最多 10 轮；历史上下文按条数与字符数截断。
- 还没有图形化的工具执行审批；安全边界依赖技能开关与角色职责。

## License

MIT
