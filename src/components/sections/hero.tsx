import Image from "next/image";
import { siteConfig } from "@/config/site";
import { getAccommodations } from "@/lib/content";
import { formatRM } from "@/lib/format";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";

const heroImage = localImage(
  "/assets/aluna/hero/mountain-path-morning.jpg",
  "A winding garden path through coconut palms and shady trees at Aluna Campsite, with forested hills under a blue sky",
);

/**
 * The place hero: one full-bleed photograph of the campsite with nothing on
 * it, and the words on the ground below — what it is, where, and one hard
 * fact (price and drive time). The photograph grows to fill whatever the
 * words leave of the first screen.
 */
export async function Hero() {
  const accommodations = await getAccommodations();
  const prices = accommodations
    .filter((a) => a.status === "open")
    .flatMap((a) => a.pricing ?? [])
    .map((p) => p.price);
  const from = prices.length ? Math.min(...prices) : undefined;

  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[calc(100svh-var(--header-height))] flex-col bg-cream-50"
    >
      <div className="relative min-h-[17rem] flex-1 overflow-hidden bg-forest-900 lg:max-h-[44rem]">
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          placeholder="blur"
          blurDataURL={heroImage.blurDataURL}
          preload
          sizes="100vw"
          className="animate-settle object-cover object-[50%_58%]"
        />
      </div>

      <div className="container-page grid gap-x-6 gap-y-5 pt-6 pb-8 md:pt-9 md:pb-12 lg:grid-cols-12 lg:pt-10 lg:pb-14">
        <h1 id="hero-title" className="animate-rise text-h1 lg:col-span-6">
          Campsite under coconut palms in Lenggeng
        </h1>
        <div className="lg:col-span-5 lg:col-start-7 lg:pt-1.5">
          <p className="animate-fade-up text-lead text-charcoal-600 [animation-delay:350ms]">
            {siteConfig.location.region}, {siteConfig.travel.fromKualaLumpur} from Kuala Lumpur.
            {from !== undefined && (
              <>
                {" "}
                Tents provided, from <data value={from}>{formatRM(from)}</data>.
              </>
            )}
          </p>
          <BookStayButton
            data-hero-action
            className="mt-6 w-full animate-fade-up [animation-delay:410ms] sm:w-auto"
          />
        </div>
      </div>
    </section>
  );
}
