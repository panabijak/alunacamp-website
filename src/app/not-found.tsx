import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { localImage } from "@/lib/images";

const image = localImage(
  "/assets/aluna/gallery/sandy-path-coconut-palms.jpg",
  "A sandy path winding between coconut palms",
);

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-cream-50">
        <div className="container-page grid items-center gap-x-6 gap-y-12 section-y md:grid-cols-12">
          <div className="md:col-span-6">
            <h1 className="text-h2 text-olive-800 italic">
              <span className="script">Page</span> not found
            </h1>
            <p className="mt-10 max-w-md text-lead text-charcoal-600 md:mt-12">
              The page you&apos;re looking for may have moved. The campsite is still where it was.
            </p>
            <ButtonLink href="/" size="lg" className="mt-8">
              Go to the homepage
            </ButtonLink>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-photo bg-cream-200 md:col-span-6">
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
