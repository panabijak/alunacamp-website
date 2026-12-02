import { getGalleryImages } from "@/lib/content";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { GalleryMosaic } from "@/components/gallery/gallery-mosaic";
import { LightboxTrigger } from "@/components/gallery/lightbox";
import { ExpandIcon } from "@/components/ui/icons";
import { experienceStrip } from "@/components/sections/experience-section";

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
        <GalleryMosaic images={images} exclude={experienceStrip.map((image) => image.src)}>
          <SectionHeading
            id="gallery-title"
            title="Photos of Aluna"
            aside={
              <div className="flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between md:gap-6">
                <p className="text-lead">The palms, the paths, the hills and the evenings.</p>
                <LightboxTrigger
                  index={0}
                  className="relative inline-flex shrink-0 items-center gap-2 self-start link-draw font-medium text-charcoal-900 after:absolute after:inset-x-0 after:-inset-y-2.5 md:self-auto"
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
