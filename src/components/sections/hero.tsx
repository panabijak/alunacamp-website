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
 * The first screen: the photograph full-bleed and the headline centred on it,
 * a script flourish over tall serif capitals. At the foot, where Aluna is on
 * the left, the two actions in the middle and the drive from Kuala Lumpur on
 * the right.
 */
export function Hero() {
  const travel = siteConfig.travel.fromKualaLumpur.replace(/^about /, "");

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

      <div className="container-page pt-36 pb-6 md:pb-10">
        <h1 id="hero-title" className="text-center">
          <span className="block animate-rise label text-butter-100/85 [animation-delay:150ms]">
            {siteConfig.name}
          </span>
          <span className="mt-4 block animate-rise text-hero [animation-delay:300ms] md:mt-6">
            <span className="mr-[0.15em] script">Your little</span>
            <span className="caps">escape</span>
            <span className="block caps">into nature.</span>
          </span>
        </h1>

        <div className="mt-10 grid animate-rise items-center gap-x-6 gap-y-6 [animation-delay:500ms] md:mt-16 lg:mt-20 lg:grid-cols-[1fr_auto_1fr]">
          <p className="order-2 text-center text-[0.9375rem] text-butter-100/85 lg:order-none lg:text-left">
            {siteConfig.location.short}
            <span className="lg:hidden"> · About {travel} from Kuala Lumpur</span>
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="#about" variant="light" size="lg">
              Explore Aluna
              <ArrowDownIcon />
            </ButtonLink>
            <BookStayButton data-hero-action variant="outline-light" size="lg" />
          </div>
          <p className="order-3 hidden text-right text-[0.9375rem] text-butter-100/85 lg:block">
            About {travel} from Kuala Lumpur
          </p>
        </div>
      </div>
    </section>
  );
}
