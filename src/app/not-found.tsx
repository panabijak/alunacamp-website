import Image from "next/image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { localImage } from "@/lib/images";

const image = localImage(
  "/assets/aluna/gallery/sandy-path-coconut-palms.jpg",
  "A sandy path winding between coconut palms",
);

export default function NotFound() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main id="main" className="bg-cream-50 pt-(--header-height)">
        <div className="container-page grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow text-ember-700">Page not found</p>
            <h1 className="mt-4 text-h1">
              This path doesn&apos;t <em className="font-light">lead anywhere.</em>
            </h1>
            <p className="mt-5 max-w-md text-lead text-charcoal-600">
              The page you&apos;re looking for may have moved. Let&apos;s get you back to the
              campsite.
            </p>
            <ButtonLink href="/" size="lg" className="mt-8">
              Back to Aluna
            </ButtonLink>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              blurDataURL={image.blurDataURL}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
