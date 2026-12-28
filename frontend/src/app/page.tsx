import { FeaturesSection } from "@/components/landing/features-section";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { getI18n } from "@/core/i18n/server";

export default async function LandingPage() {
  const { locale, t } = await getI18n();
  const landing = t.home.landing;
  return (
    <div className="bg-background text-foreground min-h-screen w-full overflow-x-clip">
      <Header locale={locale} />
      <main className="flex w-full flex-col">
        <Hero t={landing} />
        <FeaturesSection t={landing} />
        <HowItWorksSection t={landing} />
      </main>
      <Footer />
    </div>
  );
}
