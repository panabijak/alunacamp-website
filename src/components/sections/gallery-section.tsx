import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getGalleryImages } from "@/lib/content";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { GalleryMosaic } from "@/components/gallery/gallery-mosaic";
import { LightboxTrigger } from "@/components/gallery/lightbox";
import { ExpandIcon } from "@/components/ui/icons";
import { introImageSrc } from "@/components/sections/intro-section";
import { BAND_SRC } from "@/components/sections/photo-band";
import { basicCampCover } from "@/content/accommodations";

/** Photographs already shown in other sections stay off the grid (but in the lightbox). */
const shownElsewhere = [introImageSrc.tall, introImageSrc.small, BAND_SRC, basicCampCover.src];

export async function GallerySection({ locale }: { locale: Locale }) {
  const { gallery } = getDictionary(locale);
  const images = await getGalleryImages(locale);
  if (images.length === 0) return null;

  return (
    <Section
      id="gallery"
      tone="cream"
      aria-labelledby="gallery-title"
      className="pt-0 md:pt-0 xl:pt-0"
    >
      <div className="container-page">
        <GalleryMosaic
          images={images}
          exclude={shownElsewhere}
          labels={{
            viewer: gallery.viewer,
            close: gallery.close,
            previous: gallery.previous,
            next: gallery.next,
            viewLarger: gallery.viewLarger,
          }}
        >
          <SectionHeading
            id="gallery-title"
            title={
              <>
                <span className="script">{gallery.titleScript}</span> {gallery.titleRest}
              </>
            }
            aside={
              <div className="flex flex-col items-center gap-5">
                <p>{gallery.intro}</p>
                <LightboxTrigger
                  index={0}
                  className="relative pill gap-2 px-5! py-3! text-[0.9375rem] font-medium text-olive-900 transition-colors pointer-fine:hover:bg-olive-900/5"
                >
                  {gallery.seeAll(images.length)} <ExpandIcon className="size-4" />
                </LightboxTrigger>
              </div>
            }
          />
        </GalleryMosaic>
      </div>
    </Section>
  );
}
