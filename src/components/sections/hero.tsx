import Image from "next/image";
import { siteConfig } from "@/config/site";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { ButtonLink } from "@/components/ui/button";
import { ArrowDownIcon } from "@/components/ui/icons";

const heroImage = localImage(
  "/assets/aluna/hero/mountain-path-morning.jpg",
  "A winding garden path through coconut palms and shady trees at Aluna Campsite, with forested hills under a blue sky",
);

/**
 * The first screen: the photograph full-bleed, the name and headline set
 * large at the lower left, then a hairline row with where Aluna is, how far
 * it is from Kuala Lumpur and the two actions.
 */
export function Hero() {
  const travel = siteConfig.travel.fromKualaLumpur.replace(/^about /, "");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[max(38rem,100svh)] flex-col justify-end overflow-hidden bg-forest-900 text-cream-50"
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
      {/* Readability: a soft shade rising from the foot, where the words sit; the hills stay clear. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(22_33_26/0.86)_0%,rgb(22_33_26/0.5)_34%,rgb(22_33_26/0.08)_62%,transparent_75%)]"
      />

      <div className="container-page pt-36 pb-6 md:pb-10">
        <h1 id="hero-title">
          <span className="block animate-rise eyebrow text-cream-50/85 [animation-delay:150ms]">
            {siteConfig.name}
          </span>
          <span className="mt-5 block animate-rise text-hero [animation-delay:300ms] md:mt-7">
            <span className="sm:whitespace-nowrap">Your little escape</span>{" "}
            <em className="sm:block">into nature.</em>
          </span>
        </h1>

        <div className="mt-10 grid animate-rise gap-x-6 gap-y-6 border-t border-cream-50/30 pt-6 [animation-delay:500ms] md:mt-16 lg:mt-20 lg:grid-cols-12 lg:items-center">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 lg:col-span-6">
            <div>
              <dt className="label text-cream-50/65">Where</dt>
              <dd className="mt-1.5 text-[0.9375rem] md:text-base">{siteConfig.location.short}</dd>
            </div>
            <div>
              <dt className="label text-cream-50/65">From Kuala Lumpur</dt>
              <dd className="mt-1.5 text-[0.9375rem] md:text-base">About {travel} by car</dd>
            </div>
          </dl>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <ButtonLink href="#about" variant="light" size="lg">
              Explore Aluna
              <ArrowDownIcon />
            </ButtonLink>
            <BookStayButton data-hero-action variant="outline-light" size="lg" />
          </div>
        </div>
      </div>
    </section>
  );
}
