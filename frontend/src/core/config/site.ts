/**
 * Delve 站点公共配置：品牌与默认界面语言。
 *
 * - 默认语言：修改 `defaultLocale`（"zh-CN" | "en-US"）即可；用户可在页面
 *   右上角一键切换中英文，切换结果写入 `locale` cookie 并覆盖默认值。
 * - 色板等主题 token 的公共配置在 `src/core/theme/delve.ts`。
 */

export const siteConfig = {
  name: "Delve",
  defaultLocale: "zh-CN",
  // TODO: point at the published Delve repository once it exists.
  githubUrl: "https://github.com/empiare",
} as const;

export type SiteConfig = typeof siteConfig;
