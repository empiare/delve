/**
 * About Delve markdown content. Inlined to avoid raw-loader dependency
 * (Turbopack cannot resolve raw-loader for .md imports).
 */
import { APP_VERSION } from "@/version";

export const aboutMarkdown = `# Delve ${APP_VERSION}

> **Deep research, on the record.** · 深度研究，落纸成文。

Delve 是一个深度研究智能体：把一个提问变成一份带引用、可追溯的研究报告。
基于开源项目 [deer-flow](https://github.com/bytedance/deer-flow) v2.2.0（MIT License）二次开发。

---

## 核心能力

* **深度研究流水线**：规划拆解、子代理并行检索、汇总成稿，引用可追溯。
* **技能与工具**：内置与自定义 skills、MCP 插件扩展能力。
* **线程隔离沙箱**：代码可执行、文件可留存、产物可收集。
* **上下文工程**：子代理上下文隔离、摘要压缩、长期记忆。

---

## License

Delve 基于 deer-flow 二次开发，按 **MIT License** 分发。
原版权归 Bytedance Ltd. and/or its affiliates 及 DeerFlow Authors 所有，详见仓库根目录 \`LICENSE\`。

---

## 致谢

感谢 [deer-flow](https://github.com/bytedance/deer-flow) 原作者 [Daniel Walnut](https://github.com/hetaoBackend/)、[Henry Li](https://github.com/magiccube/) 及所有上游贡献者；
本项目的 agent 运行时与网关来自上游 deer-flow 2.2.0。
`;
