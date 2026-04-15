import { FloatingBottomNav } from "@/components/FloatingBottomNav";
import { FinishingTouch } from "@/components/FinishingTouch";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { ServiceCards } from "@/components/ServiceCards";
import { SiteFooter } from "@/components/SiteFooter";
import { getHeroVisual } from "@/components/hero/hero-visual";

export default async function HomePage() {
  const heroVisual = await getHeroVisual();
  return (
    <>
      <main className="pb-28">
        <Hero heroImageSrc={heroVisual.src} />
        <ServiceCards />
        <FinishingTouch />
        <GallerySection />
        <SiteFooter />
      </main>
      <FloatingBottomNav />
    </>
  );
}
