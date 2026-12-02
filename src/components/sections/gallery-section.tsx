import { getGalleryImages } from "@/lib/content";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { GalleryMosaic } from "@/components/gallery/gallery-mosaic";
import { LightboxTrigger } from "@/components/gallery/lightbox";
import { ExpandIcon } from "@/components/ui/icons";
import { introImages } from "@/components/sections/intro-section";
import { bandImage } from "@/components/sections/photo-band";
import { basicCampCover } from "@/content/accommodations";

/** Photographs already shown in other sections stay off the grid (but in the lightbox). */
const shownElsewhere = [
  introImages.tall.src,
  introImages.small.src,
  bandImage.src,
  basicCampCover.src,
];

export async function GallerySection() {
  const images = await getGalleryImages();
  if (images.length === 0) return null;

  return (
    <Section
      id="gallery"
      tone="cream"
      aria-labelledby="gallery-title"
      className="pt-0 md:pt-0 xl:pt-0"
    >
      <div className="container-page">
        <GalleryMosaic images={images} exclude={shownElsewhere}>
          <SectionHeading
            id="gallery-title"
            title={
              <>
                <span className="script">Photos</span> of Aluna
              </>
            }
            aside={
              <div className="flex flex-col items-center gap-5">
                <p>The palms, the paths, the hills and the evenings.</p>
                <LightboxTrigger
                  index={0}
                  className="relative pill gap-2 px-5! py-3! text-[0.9375rem] font-medium text-olive-900 transition-colors pointer-fine:hover:bg-olive-900/5"
                >
                  See all {images.length} photos <ExpandIcon className="size-4" />
                </LightboxTrigger>
              </div>
            }
          />
        </GalleryMosaic>
      </div>
    </Section>
  );
}
