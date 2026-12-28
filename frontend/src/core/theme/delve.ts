/**
 * Delve 设计系统的公共主题配置（颜色 token 的单一事实源）。
 *
 * 运行时颜色由 `src/styles/globals.css` 的 `:root` / `.dark` 同名 CSS 变量提供，
 * Tailwind 类（`bg-background`、`text-brand`…）自动跟随明暗主题。
 * 本文件是这些 token 在 JS/TS 侧的镜像，供拿不到 CSS 变量的场景引用：
 * 画布/图表、内联 SVG、`<meta name="theme-color">`、静态导出等。
 *
 * 约定：
 * 1. 组件内引用颜色优先用 CSS 变量：`cssToken("brand")` → `"var(--brand)"`，
 *    自动适配明暗主题；
 * 2. 只有确实需要字面值时才用 `delveTheme.light` / `delveTheme.dark`；
 * 3. `--brand` 只用于品牌时刻（landing、auth、章节序号、CTA）；
 * 4. 改配色时必须同步修改 `globals.css` 与本文件，两处保持一致。
 */

const light = {
  background: "oklch(0.965 0.015 200)",
  foreground: "oklch(0.18 0.008 220)",
  card: "oklch(0.985 0.008 200)",
  cardForeground: "oklch(0.18 0.008 220)",
  popover: "oklch(0.985 0.008 200)",
  popoverForeground: "oklch(0.18 0.008 220)",
  primary: "oklch(0.55 0.19 28)",
  primaryForeground: "oklch(0.99 0 0)",
  secondary: "oklch(0.94 0.015 200)",
  secondaryForeground: "oklch(0.205 0 0)",
  muted: "oklch(0.95 0.015 200)",
  mutedForeground: "oklch(0.5 0.01 210)",
  accent: "oklch(0.93 0.015 200)",
  accentForeground: "oklch(0.205 0 0)",
  destructive: "oklch(0.577 0.245 27.325)",
  border: "oklch(0.89 0.012 200)",
  input: "oklch(0.86 0.012 200)",
  ring: "oklch(0.55 0.19 28)",
  sidebar: "oklch(0.955 0.015 200)",
  sidebarForeground: "oklch(0.18 0.008 220)",
  sidebarPrimary: "oklch(0.55 0.19 28)",
  sidebarPrimaryForeground: "oklch(0.985 0 0)",
  sidebarAccent: "oklch(0.93 0.015 200)",
  sidebarAccentForeground: "oklch(0.205 0 0)",
  sidebarBorder: "oklch(0.89 0.012 200)",
  sidebarRing: "oklch(0.708 0 0)",
  brand: "oklch(0.55 0.19 28)",
  brandForeground: "oklch(0.99 0 0)",
} as const;

const dark = {
  background: "oklch(0.29 0.015 210)",
  foreground: "oklch(0.95 0.006 200)",
  card: "oklch(0.32 0.015 210)",
  cardForeground: "oklch(0.95 0.006 200)",
  popover: "oklch(0.31 0.015 210)",
  popoverForeground: "oklch(0.95 0.006 200)",
  primary: "oklch(0.68 0.17 30)",
  primaryForeground: "oklch(0.16 0.01 210)",
  secondary: "oklch(0.36 0.015 210)",
  secondaryForeground: "oklch(0.95 0.006 200)",
  muted: "oklch(0.34 0.015 210)",
  mutedForeground: "oklch(0.75 0.01 200)",
  accent: "oklch(0.38 0.015 210)",
  accentForeground: "oklch(0.95 0.006 200)",
  destructive: "oklch(0.704 0.191 22.216)",
  border: "oklch(1 0 0 / 14%)",
  input: "oklch(1 0 0 / 20%)",
  ring: "oklch(0.68 0.17 30)",
  sidebar: "oklch(0.3 0.015 210)",
  sidebarForeground: "oklch(0.95 0.006 200)",
  sidebarPrimary: "oklch(0.68 0.17 30)",
  sidebarPrimaryForeground: "oklch(0.985 0 0)",
  sidebarAccent: "oklch(0.35 0.015 210)",
  sidebarAccentForeground: "oklch(0.95 0.006 200)",
  sidebarBorder: "oklch(1 0 0 / 14%)",
  sidebarRing: "oklch(0.556 0 0)",
  brand: "oklch(0.68 0.17 30)",
  brandForeground: "oklch(0.16 0.01 210)",
} as const satisfies Record<keyof typeof light, string>;

export const delveTheme = { light, dark } as const;

export type DelveThemeMode = keyof typeof delveTheme;
export type DelveTokenName = keyof typeof delveTheme.light;
export type DelvePalette = Record<DelveTokenName, string>;

function toCssVarName(token: DelveTokenName): string {
  return `--${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
}

/**
 * 组件内引用颜色优先用它：自动跟随明暗主题。
 * 例：cssToken("brand") → "var(--brand)"
 */
export function cssToken(token: DelveTokenName): string {
  return `var(${toCssVarName(token)})`;
}
