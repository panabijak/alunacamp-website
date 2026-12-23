import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { PhoneActionBar } from "@/components/booking/phone-action-bar";
import { ClubhouseSection } from "@/components/sections/clubhouse-section";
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
 * Homepage (one per language: "/" in Bahasa Melayu, "/en" in English), an
 * editorial sequence of numbered sections: what and where (hero) → 01 about,
 * the statement inking in → 02 stays and prices → the photo band opening to
 * full width (the section transition) → 03 things to do and the facilities →
 * 04 the clubhouse → 05 photos → 06 first-timer checklist (the one dark band)
 * → 07 getting here → 08 book.
 */
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <>
      <SiteHeader locale={lang} variant="overlay" />
      <main id="main">
        <Hero locale={lang} />
        <IntroSection locale={lang} />
        <StaySection locale={lang} />
        <PhotoBand locale={lang} />
        <ExperienceSection locale={lang} />
        <ClubhouseSection locale={lang} />
        <GallerySection locale={lang} />
        <FirstTimerSection locale={lang} />
        <LocationSection locale={lang} />
        <FinalCta locale={lang} />
      </main>
      <SiteFooter locale={lang} />
      <PhoneActionBar>
        <BookStayButton locale={lang} className="w-full" />
      </PhoneActionBar>
    </>
  );
}
