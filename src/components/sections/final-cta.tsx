import Image from "next/image";
import { siteConfig } from "@/config/site";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { Section } from "@/components/layout/section";

const image = localImage(
  "/assets/aluna/hero/sunset-over-the-hills.jpg",
  "Golden sunset breaking through clouds over the hills and valley around Aluna",
);

/** The close: the main action once more, beside a square photograph with nothing on it. */
export function FinalCta() {
  const viaWhatsApp = !siteConfig.booking.url && Boolean(siteConfig.contact.whatsappNumber);

  return (
    <Section tone="cream" aria-labelledby="final-cta-title">
      <div className="container-page grid items-center gap-x-6 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-6 lg:col-span-5">
          <h2 id="final-cta-title" className="text-h1">
            Book your tent at Aluna
          </h2>
          <p className="mt-5 max-w-md text-lead text-charcoal-600">
            Check-in from {siteConfig.stay.checkIn}, check-out by {siteConfig.stay.checkOut}.
            {viaWhatsApp && " Send us your date and group size on WhatsApp."}
          </p>
          <BookStayButton data-main-action size="lg" className="mt-8 w-full sm:w-auto" />
        </div>
        <div className="relative aspect-square overflow-hidden bg-cream-200 md:col-span-6 md:col-start-7">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            placeholder="blur"
            blurDataURL={image.blurDataURL}
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>
      </div>
    </Section>
  );
}
