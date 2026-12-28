# Delve

**Deep research, on the record.** · 深度研究，落纸成文。

Delve 是一个深度研究智能体：把一个提问变成一份带引用、可追溯的研究报告。
它基于开源项目 [deer-flow](https://github.com/bytedance/deer-flow) v2.2.0（MIT）二次开发，
重做了品牌与视觉——Editorial 研究报告刊风、淡青灰 / 深青灰双主题、朱砂红品牌色、中 / 英文一键切换。

![Delve landing](assets/landing.png)

## 功能

- **深度研究流水线**：规划拆解 → 子代理并行检索 → 汇总成稿，引用可追溯
- **技能、工具与 MCP 插件**：可组合扩展
- **线程隔离沙箱**：代码执行、文件留存、产物收集
- **定时任务、自定义智能体、知识库检索**
- **界面**：默认中文，中 / 英文一键切换；浅色 / 深色双主题

## 架构

Next.js 16 前端 + FastAPI Gateway + LangGraph 风格的 agent 运行时。

| 目录 | 内容 |
| --- | --- |
| `frontend/` | Next.js 16 前端（landing / workspace / 登录 / 内置文档） |
| `backend/app/` | FastAPI Gateway（REST API、IM 渠道） |
| `backend/packages/harness/` | agent 框架本体（agent loop、middleware、工具、memory、sandbox） |
| `docker/` | Compose 与 nginx 配置 |

## 快速开始

> 需要 Docker（本地开发也可直接用 Node 22+ / pnpm 10 跑前端）。

```bash
make config         # 生成 config.yaml / extensions_config.json
make install        # 安装依赖
make docker-start   # 或 make dev 本地热更新
```

浏览器打开 <http://localhost:2026>。

## 改造说明：相对 deer-flow v2.2.0 改了什么

- **品牌**：Delve 字标 + 徽记（墨底衬线 D + 朱砂短划）、Newsreader 衬线、页面文案品牌替换
- **视觉**：landing 整页重写为 Editorial 研究报告刊风；登录 / 初始化页同款细线卡片；
  主题色板由「无品牌色暖中性」改为「淡青灰 / 深青灰 + 朱砂红 `--brand`」
- **配置化**：主题 token 公共配置 `frontend/src/core/theme/delve.ts`；
  站点配置（默认语言等）`frontend/src/core/config/site.ts`
- **国际化**：默认中文，landing / 登录页一键切换中英文（写入 `locale` cookie）
- **清理**：移除旧 landing 区块与 GitHub star 计数器、隐藏内置文档入口、重写本 README

## License 与归属

本项目按 **MIT License** 分发，原始版权声明保留在 [`LICENSE`](LICENSE)（Bytedance Ltd. and/or its affiliates / DeerFlow Authors）。
基于 [bytedance/deer-flow](https://github.com/bytedance/deer-flow) v2.2.0 二次开发。
