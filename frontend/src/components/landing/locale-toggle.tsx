"use client";

import { useRouter } from "next/navigation";
import { useContext, useEffect, useTransition } from "react";

import { I18nContext } from "@/core/i18n/context";
import { setLocaleInCookie } from "@/core/i18n/cookies";
import type { Locale } from "@/core/i18n/locale";
import { cn } from "@/lib/utils";

/**
 * 一键切换中英文：写 locale cookie 并刷新服务端组件；
 * 在 I18nProvider 内（workspace / auth）时同时即时更新客户端上下文。
 */
export function LocaleToggle({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const router = useRouter();
  const i18n = useContext(I18nContext);
  const [pending, startTransition] = useTransition();
  const next: Locale = locale === "zh-CN" ? "en-US" : "zh-CN";

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        setLocaleInCookie(next);
        i18n?.setLocale(next);
        startTransition(() => router.refresh());
      }}
      aria-label={locale === "zh-CN" ? "Switch to English" : "切换到中文"}
      className={cn(
        "text-muted-foreground hover:text-foreground font-mono text-xs tracking-wider transition-colors disabled:opacity-50",
        className,
      )}
    >
      {locale === "zh-CN" ? "EN" : "中文"}
    </button>
  );
}
