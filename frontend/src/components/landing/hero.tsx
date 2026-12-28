import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { Translations } from "@/core/i18n/locales/types";

type LandingCopy = Translations["home"]["landing"];

export function Hero({ t }: { t: LandingCopy }) {
  return (
    <section className="container-md mx-auto px-4 pt-28 pb-10 sm:pt-32">
      <div className="border-foreground/80 text-muted-foreground flex items-center justify-between border-b-2 pb-2 font-mono text-[11px] tracking-[0.18em] uppercase">
        <span>{t.heroEyebrow}</span>
        <span>OPEN SOURCE · MIT</span>
      </div>
      <div className="mt-10 grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
            {t.heroTitleLead}
            <br />
            <em className="text-brand font-serif italic">
              {t.heroTitleAccent}
            </em>
          </h1>
          <p className="text-muted-foreground mt-6 max-w-xl text-base leading-relaxed sm:text-lg">
            {t.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-brand text-brand-foreground hover:bg-brand/90"
            >
              <Link href="/workspace">
                {t.openWorkspace}
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="#how-it-works">{t.heroHowItWorksCta}</Link>
            </Button>
          </div>
        </div>
        <div className="lg:col-span-5">
          <figure>
            <div className="border-border bg-card rounded-sm border p-6 shadow-sm sm:p-7">
              <div className="border-foreground/80 text-muted-foreground flex items-center justify-between border-b pb-2 font-mono text-[10px] tracking-[0.18em] uppercase">
                <span>{t.specimenLabel}</span>
                <span className="text-brand">No. 01</span>
              </div>
              <h2 className="mt-4 font-serif text-2xl leading-snug sm:text-[1.7rem]">
                {t.specimenTitle}
              </h2>
              <p className="text-muted-foreground mt-1.5 font-mono text-[10px] tracking-[0.12em] uppercase">
                {t.specimenMeta}
              </p>
              <p className="border-brand text-foreground/85 mt-5 border-l-2 pl-3 font-serif text-[15px] leading-relaxed italic">
                {t.specimenAbstract}
              </p>
              <div className="mt-5">
                <h3 className="text-brand font-mono text-[10px] font-medium tracking-[0.18em] uppercase">
                  {t.specimenFindingLabel}
                </h3>
                <p className="text-foreground/80 mt-1.5 text-sm leading-relaxed">
                  {t.specimenBody}
                </p>
              </div>
            </div>
            <figcaption className="text-muted-foreground mt-3 font-mono text-[11px] tracking-[0.15em] uppercase">
              {t.specimenCaption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
