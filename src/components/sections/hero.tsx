import Image from "next/image";
import { siteConfig } from "@/config/site";
import { homePath, locales, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { ButtonLink } from "@/components/ui/button";
import { ArrowDownIcon } from "@/components/ui/icons";

const HERO_SRC = "/assets/aluna/hero/mountain-path-morning.jpg";

/**
 * The first screen: the photograph full-bleed and the headline centred on it,
 * a script flourish over tall serif capitals. At the foot, where Aluna is and
 * how far from Kuala Lumpur on the left, the two actions in the middle and the
 * quiet BM | EN selector on the right (under the actions on a phone), all on
 * the dark shade of the photo.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { location, travelTime } = await getSiteSettings(locale);
  const heroImage = localImage(HERO_SRC, dict.images.hero);
  const languageHrefs = Object.fromEntries(locales.map((l) => [l, homePath(l)])) as Record<
    Locale,
    string
  >;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(38rem,100svh)] flex-col justify-end overflow-hidden bg-olive-900 text-butter-100"
    >
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        width={heroImage.width}
        height={heroImage.height}
        placeholder="blur"
        blurDataURL={heroImage.blurDataURL}
        preload
        // The 4:3 photo covers a screen-tall box, so on tall screens it renders wider than the viewport.
        sizes="(max-aspect-ratio: 4/3) 134vh, 100vw"
        className="absolute inset-0 -z-20 size-full animate-fade object-cover object-[50%_60%]"
      />
      {/* Readability: a soft olive shade rising from the foot, where the words sit; the hills stay clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(34_42_21/0.88)_0%,rgb(34_42_21/0.55)_38%,rgb(34_42_21/0.1)_66%,transparent_80%)]"
      />

      <div className="container-page pt-36 pb-4 md:pb-8">
        <h1 id="hero-title" className="text-center">
          <span className="block animate-rise label text-butter-100/85 [animation-delay:150ms]">
            {siteConfig.name}
          </span>
          <span className="mt-4 block animate-rise text-hero [animation-delay:300ms] md:mt-6">
            <span className="mr-[0.15em] script">{dict.hero.script}</span>
            <span className="caps">{dict.hero.caps}</span>
            <span className="block caps">{dict.hero.capsLine}</span>
          </span>
        </h1>

        <div className="mt-10 grid animate-rise items-center gap-x-6 gap-y-4 [animation-delay:500ms] md:mt-16 lg:mt-20 lg:grid-cols-[1fr_auto_1fr]">
          <p className="order-2 text-center text-[0.9375rem] text-butter-100/85 lg:order-none lg:text-left">
            {location.locality}, {location.region}
            <span aria-hidden="true"> · </span>
            <br className="sm:hidden" />
            {dict.hero.fromKL(travelTime)}
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="#about" locale={locale} variant="light" size="lg">
              {dict.hero.explore}
              <ArrowDownIcon />
            </ButtonLink>
            <BookStayButton locale={locale} data-hero-action variant="outline-light" size="lg" />
          </div>
          <LanguageSwitcher
            locale={locale}
            hrefs={languageHrefs}
            label={dict.language.label}
            className="order-3 justify-center lg:justify-self-end"
          />
        </div>
      </div>
    </section>
  );
}
