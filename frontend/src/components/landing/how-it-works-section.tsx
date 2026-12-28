import type { Translations } from "@/core/i18n/locales/types";

type LandingCopy = Translations["home"]["landing"];

export function HowItWorksSection({ t }: { t: LandingCopy }) {
  const steps = [
    { num: "01", title: t.step1Title, body: t.step1Body },
    { num: "02", title: t.step2Title, body: t.step2Body },
    { num: "03", title: t.step3Title, body: t.step3Body },
  ];
  return (
    <section id="how-it-works" className="border-border scroll-mt-20 border-y">
      <div className="container-md mx-auto px-4 py-16 sm:py-20">
        <p className="text-brand font-mono text-[11px] tracking-[0.18em] uppercase">
          {t.howEyebrow}
        </p>
        <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
          {t.howTitle}
        </h2>
        <ol className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step) => (
            <li key={step.num} className="flex gap-4">
              <span className="text-brand/80 pt-1 font-serif text-4xl leading-none italic">
                {step.num}
              </span>
              <div>
                <h3 className="font-serif text-xl">{step.title}</h3>
                <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
