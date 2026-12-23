import type { Metadata } from "next";
import Image from "next/image";
import { lang } from "next/root-params";
import { defaultLocale, hasLocale, homePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localImage } from "@/lib/images";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";

const NOT_FOUND_SRC = "/assets/aluna/gallery/sandy-path-coconut-palms.jpg";

/** not-found receives no params; the language is the root parameter. */
async function currentLocale(): Promise<Locale> {
  const value = await lang();
  return hasLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDictionary(await currentLocale()).notFound.title };
}

export default async function NotFound() {
  const locale = await currentLocale();
  const dict = getDictionary(locale);
  const image = localImage(NOT_FOUND_SRC, dict.images.notFound);

  return (
    <>
      <SiteHeader locale={locale} />
      <main id="main" className="bg-cream-50">
        <div className="container-page grid items-center gap-x-6 gap-y-12 section-y md:grid-cols-12">
          <div className="md:col-span-6">
            <h1 className="text-h2 text-olive-800 italic">
              <span className="script">{dict.notFound.titleScript}</span> {dict.notFound.titleRest}
            </h1>
            <p className="mt-10 max-w-md text-lead text-charcoal-600 md:mt-12">
              {dict.notFound.body}
            </p>
            <ButtonLink href={homePath(locale)} locale={locale} size="lg" className="mt-8">
              {dict.notFound.home}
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
      <SiteFooter locale={locale} />
    </>
  );
}
