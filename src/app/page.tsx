import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { PhoneActionBar } from "@/components/booking/phone-action-bar";
import { ExperienceSection } from "@/components/sections/experience-section";
import { FinalCta } from "@/components/sections/final-cta";
import { FirstTimerSection } from "@/components/sections/first-timer-section";
import { GallerySection } from "@/components/sections/gallery-section";
import { Hero } from "@/components/sections/hero";
import { IntroSection } from "@/components/sections/intro-section";
import { LocationSection } from "@/components/sections/location-section";
import { PhotoBand } from "@/components/sections/photo-band";
import { StaySection } from "@/components/sections/stay-section";

/**
 * Homepage, an editorial sequence of numbered sections: what and where
 * (hero) → 01 about, the statement inking in → 02 tents and prices → the
 * photo band opening to full width (the section transition) → 03 things to do
 * and what's on site → 04 photos → 05 first-timer checklist (the one dark
 * band) → 06 getting here → 07 book.
 */
export default function HomePage() {
  return (
    <>
      <SiteHeader variant="overlay" />
      <main id="main">
        <Hero />
        <IntroSection />
        <StaySection />
        <PhotoBand />
        <ExperienceSection />
        <GallerySection />
        <FirstTimerSection />
        <LocationSection />
        <FinalCta />
      </main>
      <SiteFooter />
      <PhoneActionBar>
        <BookStayButton className="w-full" />
      </PhoneActionBar>
    </>
  );
}
