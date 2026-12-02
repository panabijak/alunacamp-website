import Image from "next/image";
import { siteConfig } from "@/config/site";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { Section } from "@/components/layout/section";
import { SectionLabel } from "@/components/layout/section-heading";

const image = localImage(
  "/assets/aluna/hero/sunset-over-the-hills.jpg",
  "Golden sunset breaking through clouds over the hills and valley around Aluna",
);

/**
 * The close: the main action once more. The headline at the top of the left
 * half, the line and the button at its foot, level with the foot of a tall
 * photograph with nothing on it.
 */
export function FinalCta() {
  const viaWhatsApp = !siteConfig.booking.url && Boolean(siteConfig.contact.whatsappNumber);

  return (
    <Section tone="cream" aria-labelledby="final-cta-title" className="pt-0 md:pt-0 xl:pt-0">
      <div className="container-page">
        <SectionLabel index="07">Book</SectionLabel>

        <div className="mt-12 grid gap-x-6 gap-y-12 md:mt-20 md:grid-cols-12 lg:mt-24">
          <div className="flex flex-col justify-between gap-10 md:col-span-6">
            <h2 id="final-cta-title" className="max-w-[9ch] text-h1">
              Book your tent at Aluna
            </h2>
            <div>
              <p className="max-w-md text-lead text-charcoal-600">
                Check-in from {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}.
                {viaWhatsApp && " Send us your date and group size on WhatsApp."}
              </p>
              <BookStayButton data-main-action size="lg" className="mt-8 w-full sm:w-auto" />
            </div>
          </div>
          <div className="relative aspect-4/5 overflow-hidden bg-cream-200 md:col-span-6 lg:col-span-5 lg:col-start-8">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover object-[62%_50%]"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
