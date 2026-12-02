import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FacilitiesSection } from "@/components/sections/facilities-section";
import { FinalCta } from "@/components/sections/final-cta";
import { FirstTimerSection } from "@/components/sections/first-timer-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { Introduction } from "@/components/sections/introduction";
import { LocationSection } from "@/components/sections/location-section";
import { StaySection } from "@/components/sections/stay-section";
import { WhyAluna } from "@/components/sections/why-aluna";

/**
 * Homepage — a visual story: arrive (hero) → discover (intro, stay, why,
 * experience, facilities, gallery) → prepare (first-timer checklist) →
 * visit (location) → act (final CTA).
 */
export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main">
        <Hero />
        <Introduction />
        <StaySection />
        <WhyAluna />
        <ExperienceSection />
        <FacilitiesSection />
        <GallerySection />
        <FirstTimerSection />
        <LocationSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
