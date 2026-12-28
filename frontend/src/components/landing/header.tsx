import { GitHubLogoIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { DEFAULT_LOCALE, type Locale } from "@/core/i18n/locale";
import { getI18n } from "@/core/i18n/server";
import { cn } from "@/lib/utils";

import { DelveMark } from "./delve-mark";
import { DELVE_GITHUB_URL } from "./links";
import { LocaleToggle } from "./locale-toggle";
import { MobileNav } from "./mobile-nav";

export type HeaderProps = {
  className?: string;
  homeURL?: string;
  locale?: Locale;
  /** Optional search control, e.g. the docs layout's Pagefind search. */
  search?: ReactNode;
};

export async function Header({
  className,
  homeURL,
  locale,
  search,
}: HeaderProps) {
  const { locale: resolvedLocale, t } = await getI18n(locale ?? DEFAULT_LOCALE);
  const landing = t.home.landing;
  return (
    <header
      className={cn(
        "container-md bg-background/85 fixed top-0 right-0 left-0 z-20 mx-auto flex h-16 items-center justify-between gap-3 px-4 backdrop-blur-xs",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-6">
        <Link
          href={homeURL ?? "/"}
          className="flex items-center gap-2 whitespace-nowrap"
        >
          <DelveMark className="size-5" />
          <span className="font-serif text-xl leading-none">Delve</span>
        </Link>
      </div>
      <nav className="ml-auto hidden items-center gap-6 text-sm font-medium sm:flex md:gap-8">
        <Link
          href="/#features"
          className="text-secondary-foreground hover:text-foreground transition-colors"
        >
          {landing.navFeatures}
        </Link>
        <Link
          href="/#how-it-works"
          className="text-secondary-foreground hover:text-foreground transition-colors"
        >
          {landing.navHowItWorks}
        </Link>
      </nav>
      {search && <div className="hidden w-40 sm:block lg:w-56">{search}</div>}
      <div className="hidden items-center gap-2 sm:flex">
        <Button variant="ghost" size="sm" asChild>
          <a
            href={DELVE_GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <GitHubLogoIcon className="size-4" />
          </a>
        </Button>
        <Button
          size="sm"
          asChild
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <Link href="/workspace">{landing.openWorkspace}</Link>
        </Button>
      </div>
      <LocaleToggle locale={resolvedLocale} />
      <MobileNav
        links={[
          { href: "/#features", label: landing.navFeatures },
          { href: "/#how-it-works", label: landing.navHowItWorks },
          { href: "/workspace", label: landing.openWorkspace },
          { href: DELVE_GITHUB_URL, label: "GitHub" },
        ]}
        search={search}
      />
      <hr className="border-border absolute top-16 right-0 left-0 z-10 m-0 h-px w-full border-0 border-t" />
    </header>
  );
}
