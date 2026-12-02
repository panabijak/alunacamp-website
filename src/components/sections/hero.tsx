import Image from "next/image";
import { siteConfig } from "@/config/site";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { ButtonLink } from "@/components/ui/button";
import { ArrowDownIcon, MapPinIcon } from "@/components/ui/icons";

const heroImage = localImage(
  "/assets/aluna/hero/mountain-path-morning.jpg",
  "A winding garden path through coconut palms and shady trees at Aluna Campsite, with forested hills under a blue sky",
);

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(36rem,calc(100svh-var(--header-height)))] items-end overflow-hidden bg-forest-900 text-cream-50"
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
      {/* Readability: soft shade at the bottom-left where the text sits; the hills and path stay clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(22_33_26/0.82)_0%,rgb(22_33_26/0.35)_38%,transparent_62%),linear-gradient(to_right,rgb(22_33_26/0.35),transparent_55%)]"
      />

      <div className="container-page pt-24 pb-12 md:pb-20">
        <div className="max-w-3xl">
          <h1 id="hero-title">
            <span className="block animate-rise eyebrow text-cream-50/85 [animation-delay:150ms]">
              {siteConfig.name}
            </span>
            <span className="mt-5 block animate-rise text-hero [animation-delay:300ms]">
              Your little escape <em className="font-light">into nature.</em>
            </span>
          </h1>

          <p className="mt-6 flex animate-rise items-center gap-2 text-lead text-cream-50/85 [animation-delay:450ms]">
            <MapPinIcon className="size-5 shrink-0" />
            {siteConfig.location.short}
          </p>

          <div className="mt-9 flex animate-rise flex-wrap gap-3 [animation-delay:600ms]">
            <ButtonLink href="#visit" variant="light" className="sm:h-14 sm:px-7 sm:text-base">
              Explore Aluna
              <ArrowDownIcon />
            </ButtonLink>
            <BookStayButton
              data-hero-action
              variant="outline-light"
              className="sm:h-14 sm:px-7 sm:text-base"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
