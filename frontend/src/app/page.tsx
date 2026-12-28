import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { DEFAULT_LOCALE } from "@/core/i18n/locale";
import { getI18n } from "@/core/i18n/server";

export default async function LandingPage() {
  const { t } = await getI18n(DEFAULT_LOCALE);
  const landing = t.home.landing;
  return (
    <div className="bg-background text-foreground min-h-screen w-full overflow-x-clip">
      <Header locale={DEFAULT_LOCALE} />
      <main className="flex w-full flex-col">
        <Hero t={landing} />
        <FeaturesSection t={landing} />
        <HowItWorksSection t={landing} />
      </main>
      <Footer />
    </div>
  );
}
