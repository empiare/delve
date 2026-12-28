import type { Translations } from "@/core/i18n/locales/types";

type LandingCopy = Translations["home"]["landing"];

export function FeaturesSection({ t }: { t: LandingCopy }) {
  const features = [
    { num: "01", title: t.feature1Title, body: t.feature1Body },
    { num: "02", title: t.feature2Title, body: t.feature2Body },
    { num: "03", title: t.feature3Title, body: t.feature3Body },
  ];
  return (
    <section
      id="features"
      className="container-md mx-auto scroll-mt-20 px-4 py-16 sm:py-20"
    >
      <p className="text-brand font-mono text-[11px] tracking-[0.18em] uppercase">
        {t.featuresEyebrow}
      </p>
      <h2 className="mt-3 max-w-2xl font-serif text-3xl leading-tight sm:text-4xl md:text-5xl">
        {t.featuresTitle}
      </h2>
      <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {features.map((feature) => (
          <article key={feature.num} className="border-border border-t pt-5">
            <span className="text-brand font-serif text-[2.5rem] leading-none italic">
              {feature.num}
            </span>
            <h3 className="mt-4 font-serif text-xl">{feature.title}</h3>
            <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
              {feature.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
