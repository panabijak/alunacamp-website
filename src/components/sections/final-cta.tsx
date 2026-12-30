import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { formatTime } from "@/lib/format";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { Section } from "@/components/layout/section";

const CLOSE_SRC = "/assets/aluna/hero/sunset-over-the-hills.jpg";

/**
 * The close: a centred headline with a script flourish, one line, and the main
 * action as a round olive button, then a wide rounded photograph with nothing
 * on it.
 */
export async function FinalCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const image = localImage(CLOSE_SRC, dict.images.close);
  const { bookingUrl, whatsapp, checkInTime, checkOutTime } = await getSiteSettings(locale);
  const viaWhatsApp = !bookingUrl && Boolean(whatsapp);

  return (
    <Section tone="cream" aria-labelledby="final-cta-title" className="pt-0 md:pt-0 xl:pt-0">
      <div className="container-page">
        <div className="flex flex-col items-center text-center">
          <h2 id="final-cta-title" className="max-w-[14ch] text-h2 text-olive-800 italic">
            <span className="script">{dict.close.titleScript}</span> {dict.close.titleRest}
          </h2>
          <p className="mt-6 max-w-md text-lead text-charcoal-600 md:mt-8">
            {dict.close.line(formatTime(checkInTime, locale), formatTime(checkOutTime, locale))}
            {viaWhatsApp && ` ${dict.close.viaWhatsApp}`}
          </p>
          <BookStayButton
            locale={locale}
            data-main-action
            className="mt-8 size-32 px-4! text-center text-base whitespace-normal md:mt-10 md:size-36"
          />
        </div>

        <div className="relative mt-14 aspect-4/5 overflow-hidden rounded-photo bg-cream-200 sm:aspect-16/9 md:mt-20 lg:aspect-[21/9]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            placeholder="blur"
            blurDataURL={image.blurDataURL}
            sizes="(min-width: 1440px) 1330px, 100vw"
            className="object-cover object-[62%_55%]"
          />
        </div>
      </div>
    </Section>
  );
}
