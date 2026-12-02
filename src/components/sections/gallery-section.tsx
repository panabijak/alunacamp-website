import { getGalleryImages } from "@/lib/content";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { GalleryMosaic } from "@/components/gallery/gallery-mosaic";

export async function GallerySection() {
  const images = await getGalleryImages();
  if (images.length === 0) return null;

  return (
    <Section id="gallery" tone="cream" aria-labelledby="gallery-title">
      <div className="container-page">
        <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="gallery-title"
            eyebrow="Gallery"
            title={
              <>
                A glimpse of <em className="font-light">Aluna.</em>
              </>
            }
            intro="Palms, paths, hills and golden light. Real photos from Aluna."
          />
          <p className="reveal text-sm text-charcoal-500">Tap any photo to view it larger.</p>
        </div>
        <GalleryMosaic images={images} />
      </div>
    </Section>
  );
}
