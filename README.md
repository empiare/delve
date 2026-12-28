# Delve

**Deep research, on the record.** · 深度研究，落纸成文。

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Delve 是一个深度研究智能体：把一个提问变成一份带引用、可追溯的研究报告。
主智能体先拆解问题、规划步骤，再委派子智能体并行检索，最后汇总成稿；整个过程在按会话隔离的工作区里完成。
界面采用 Editorial 研究报告刊风——淡青灰 / 深青灰双主题、朱砂红品牌色，默认中文，支持中 / 英文一键切换。

![Delve landing](assets/landing.png)

## 目录

- [功能](#功能)
- [架构](#架构)
- [快速开始](#快速开始)
- [配置说明](#配置说明)
- [核心概念](#核心概念)
- [内置技能](#内置技能)
- [开发指南](#开发指南)
- [项目结构](#项目结构)
- [主要改造](#主要改造)
- [常见问题](#常见问题)
- [License](#license)

## 功能

- **深度研究流水线**：规划拆解 → 子代理并行检索 → 汇总成稿，引用可追溯
- **研究与办公技能**：内置 20+ 技能（深度研究、数据分析、论文审读、PPT / 图表 / 图片 / 视频 / 播客生成、网页设计等），可自行编写与安装
- **工具与 MCP 插件**：工具组（web / 文件读写 / bash / browser / knowledge）按需启用，支持接入 MCP 服务器与 Python 扩展
- **线程隔离沙箱**：每个会话独立工作区，支持代码执行、文件读写、产物收集与在线预览
- **定时任务、自定义智能体、项目、知识库检索**：常用工作流可沉淀为自定义智能体或定时任务；知识检索可选 RAGFlow / LightRAG
- **多渠道接入**：飞书、钉钉、企业微信、微信、QQ、Slack、Discord、Telegram、GitHub 等 IM / Webhook 渠道
- **多模型支持**：任意 OpenAI 兼容接口，以及 DeepSeek、Claude、MiniMax、StepFun 等内置适配；按模型声明思考 / 视觉能力
- **界面**：默认中文，中 / 英文一键切换；浅色 / 深色双主题

## 架构

Next.js 16 前端 + FastAPI Gateway + LangGraph 风格的 agent 运行时，统一由 Nginx 反向代理。

| 组件 | 端口 | 职责 |
| --- | --- | --- |
| Nginx | 2026 | 统一入口：`/api/*` 反代到 Gateway，其余请求交给前端；也是唯一对外发布的端口 |
| Gateway | 8001 | FastAPI REST API + 嵌入式 agent 运行时（模型、工具、技能、记忆、上传、产物、线程、运行与流式输出） |
| Frontend | 3000 | Next.js 16 Web 界面（landing / workspace / 登录 / 初始化） |
| Redis | 6379（容器内） | 运行状态与事件流，Docker 模式下随栈启动 |

请求路由：

- `/api/langgraph/*` → 重写到 Gateway 原生路由，供对话、线程与流式输出使用
- `/api/*`（其他）→ Gateway 的模型、MCP、技能、记忆、产物、上传等接口
- `/`（非 API）→ 前端页面

智能体运行时的核心是一条主智能体 + 中间件链：线程数据隔离 → 动态模型选择 → 技能 / 记忆注入 → 工具与 MCP → 子智能体委派 → 沙箱执行 → 摘要压缩。

## 快速开始

### 前置条件

- **Docker 方式**：Docker + Docker Compose，其余无需安装
- **本地进程方式**：Node.js 22+、pnpm 10.26.2+、Python 3.12+、uv、nginx
- **make**：Linux / macOS 自带；Windows 建议在 Git Bash 中执行

### 1. 生成配置

```bash
make config        # 从 *.example 复制生成 config.yaml / .env / frontend/.env；已存在则中止
# 或使用交互式向导（推荐首次使用）：
make setup         # 选择 LLM 提供商、联网搜索、沙箱执行方式、IM 渠道等
```

### 2. 安装依赖

```bash
make install       # 后端 uv sync + 前端 pnpm install
```

### 3. 启动

```bash
# 方式 A：Docker 开发环境（热更新，推荐）
make docker-start

# 方式 B：本地进程（Gateway + Frontend + Nginx，热更新）
make dev

# 方式 C：生产模式（Docker 构建镜像后以优化模式运行）
make up
```

启动后打开 <http://localhost:2026>。首次访问会进入初始化页，按提示创建管理员账号，然后即可开始对话。

常用命令：

| 命令 | 说明 |
| --- | --- |
| `make check` | 检查本机工具依赖是否齐全 |
| `make doctor` | 检查配置与系统环境是否可用 |
| `make stop` | 停止本地进程方式启动的服务 |
| `make docker-stop` | 停止 Docker 开发服务 |
| `make docker-logs` | 查看 Docker 开发服务日志（另有 `docker-logs-frontend` / `docker-logs-gateway` / `docker-logs-redis`） |
| `make prod-logs` | 查看 `make up` 生产栈日志 |
| `make down` | 停止并移除生产容器 |
| `make setup-sandbox` | 预拉沙箱容器镜像（使用容器沙箱时建议执行） |
| `make clean` | 停止本地服务并删除本地运行数据（数据库、会话、上传、记忆等） |

## 配置说明

| 文件 | 用途 | 是否入库 |
| --- | --- | --- |
| `config.yaml` | 主配置：模型、工具、沙箱、记忆、调度器、数据库等（字段说明见 `config.example.yaml` 注释） | 否（gitignore） |
| `.env` | 密钥与第三方服务凭据（搜索 API Key、模型 Key 等，模板见 `.env.example`） | 否 |
| `extensions_config.json` | MCP 服务器与技能启用状态（模板见 `extensions_config.example.json`） | 否 |
| `frontend/.env` | 前端环境变量（模板见 `frontend/.env.example`） | 否 |

模型在 `config.yaml` 的 `models:` 下声明，示例（完整字段与注释见 `config.example.yaml`）：

```yaml
models:
  - name: my-model
    display_name: My Model
    model: <model-id>
    api_base: https://api.example.com/v1
    api_key: $MY_API_KEY
    timeout: 600.0
    max_retries: 2
    context_window: 131072
    supports_thinking: false
    supports_vision: false
```

`api_key` 支持 `$ENV_VAR` 写法，从 `.env` 读取。工具、MCP、沙箱、定时任务等开关都在 `config.yaml` 对应段落中；`make config-upgrade` 可把模板新增字段合并进已有配置。

## 核心概念

| 概念 | 说明 |
| --- | --- |
| 会话（Thread） | 一次对话一个线程，拥有独立的沙箱工作区、上传目录、产物目录与事件流 |
| 主智能体 / 子智能体 | 主智能体（lead agent）拆解任务，通过子智能体并行执行检索与研究，支持批量子代理与任务连续性 |
| 自定义智能体 | `/workspace/agents`：为特定场景保存的智能体配置（模型、技能、提示词等） |
| 项目 | `/workspace/projects`：按项目组织会话、文件与知识 |
| 定时任务 | `/workspace/scheduled-tasks`：定时触发对话任务（需在 `config.yaml` 开启 `scheduler.enabled`） |
| 技能（Skills） | `skills/public/` 下的 `SKILL.md` 技能包，按需加载；可自行新增或安装 |
| 工具与 MCP | 工具组（web / file:read / file:write / bash / browser / knowledge）与 MCP 服务器，在 `config.yaml` / `extensions_config.json` 中启用 |
| 沙箱 | 默认本地沙箱；可切换容器沙箱做更强隔离，`allow_host_bash` 默认关闭 |
| 记忆 | 跨会话的持久记忆，可在 `config.yaml` 的 `memory:` 段配置 |
| 知识库 | 通过 `knowledge_search` 工具对接 RAGFlow / LightRAG（默认关闭） |
| 上传与产物 | 上传文件进入会话工作区；工具生成的图表、文档、视频等产物可在界面中预览与下载 |
| IM 渠道 | 飞书、钉钉、企业微信、微信、QQ、Slack、Discord、Telegram、GitHub 等，把对话入口接到 IM |
| 扩展（Extensions） | Python 扩展，可贡献路由、中间件、工具与生命周期钩子，用 `make extension-*` 管理 |

## 内置技能

`skills/public/` 内置 20+ 技能，常用示例：

- **研究写作**：`deep-research`、`github-deep-research`、`academic-paper-review`、`systematic-literature-review`、`consulting-analysis`、`code-documentation`、`newsletter-generation`
- **数据与多媒体**：`data-analysis`、`chart-visualization`、`ppt-generation`、`image-generation`、`video-generation`、`music-generation`、`podcast-generation`
- **工程与设计**：`frontend-design`、`web-design-guidelines`、`vercel-deploy`、`skill-creator`、`skill-reviewer`、`find-skills`、`bootstrap`、`surprise-me`

技能定义见 `skills/public/<name>/SKILL.md`；自定义技能放在 `skills/custom/`（不入库）。

## 开发指南

### 前端（`frontend/`）

```bash
cd frontend
pnpm install
pnpm dev          # 开发服务器 http://localhost:3000
pnpm check        # eslint + tsc 类型检查
pnpm build        # 生产构建（含搜索索引）
```

技术栈：Next.js 16（App Router）、React 19、Tailwind CSS 4、Shadcn UI。

### 后端（`backend/`）

```bash
cd backend
make dev          # Gateway API 热更新（端口 8001）
make lint         # ruff check
make format       # ruff format
```

技术栈：Python 3.12+、FastAPI、LangGraph 风格运行时、uv 管理依赖。

### 根目录命令

`make help` 可列出全部命令；常用的还有 `make config-upgrade`（合并新配置字段）、`make dev-daemon` / `make start-daemon`（后台运行）、`make extension-list`（已安装扩展）。

## 项目结构

```
.
├── frontend/                   # Next.js 16 前端
│   └── src/
│       ├── app/                # 页面路由：landing、workspace、登录 / 初始化、产物预览
│       ├── components/         # UI 组件
│       ├── core/               # 配置、主题、国际化（theme/delve.ts、config/site.ts）
│       └── content/            # 内置文档（中 / 英）
├── backend/
│   ├── app/                    # FastAPI Gateway：REST API、IM 渠道、调度器、MCP 任务
│   ├── packages/harness/       # agent 框架本体：agent loop、中间件、工具、记忆、沙箱、技能
│   └── packages/extension-api/ # Python 扩展 API 包
├── skills/public/              # 内置技能包
├── docker/                     # Docker Compose 与 Nginx 配置
├── scripts/                    # 启动、配置、检查、部署脚本
├── assets/                     # README 截图等素材
├── config.example.yaml         # 主配置模板（各字段带完整注释）
├── extensions_config.example.json
└── Makefile                    # 统一入口：setup / config / install / dev / docker-start / up
```

## 主要改造

- **品牌**：Delve 字标 + 徽记（墨底衬线 D + 朱砂短划）、Newsreader 衬线、页面文案品牌替换
- **视觉**：landing 整页重写为 Editorial 研究报告刊风；登录 / 初始化页同款细线卡片；
  主题色板由「无品牌色暖中性」改为「淡青灰 / 深青灰 + 朱砂红 `--brand`」
- **配置化**：主题 token 公共配置 `frontend/src/core/theme/delve.ts`；
  站点配置（默认语言等）`frontend/src/core/config/site.ts`
- **国际化**：默认中文，landing / 登录页一键切换中英文（写入 `locale` cookie）
- **清理**：移除旧 landing 区块与 GitHub star 计数器、隐藏内置文档入口、重写本 README

## 常见问题

- **启动后打不开页面 / 端口被占用**：默认入口是 2026 端口（本地进程方式还会用到 8001 / 3000）。先 `make stop`（或 `make docker-stop`）清理旧进程再启动。
- **改了 `config.yaml` 要重启吗**：部分字段热加载、部分需重启，字段注释中有说明；拿不准时 `make stop && make dev`。
- **不想用 Docker**：用 `make dev` 本地进程方式，需要 Node 22+、pnpm 10.26.2+、Python 3.12+、uv 与 nginx。
- **想改默认语言或主题色**：默认语言在 `frontend/src/core/config/site.ts`，主题色板在 `frontend/src/core/theme/delve.ts`。
- **如何清空本地数据**：`make clean` 会停止本地服务并删除本地运行数据（数据库、会话、上传、记忆等），请先确认。

## License

本项目按 **MIT License** 分发，版权声明见 [`LICENSE`](LICENSE)。
