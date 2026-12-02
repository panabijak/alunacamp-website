import Image from "next/image";
import Link from "next/link";
import { valueProps } from "@/content/home";
import { localImage } from "@/lib/images";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowRightIcon } from "@/components/ui/icons";

const image = localImage(
  "/assets/aluna/gallery/palm-fronds-and-hills.jpg",
  "Coconut palm fronds framing green hills and a blue sky",
);

export function WhyAluna() {
  return (
    <section aria-labelledby="why-title" className="bg-cream-50 section-y">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <div className="reveal">
              <p className="mb-4 eyebrow text-ember-700">Why Aluna</p>
              <h2 id="why-title" className="text-h2">
                Made for slow, <em className="font-light">unhurried</em> weekends.
              </h2>
            </div>
            <div className="relative mt-10 hidden aspect-4/5 reveal-image overflow-hidden rounded-2xl lg:block">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                sizes="(min-width: 1280px) 460px, 38vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:pt-24">
          {valueProps.map((prop, index) => (
            <li
              key={prop.title}
              className="grid reveal gap-3 border-t border-(--border) py-8 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr] sm:gap-4 sm:py-10 lg:first:border-t lg:first:pt-10"
            >
              <span
                aria-hidden="true"
                className="font-serif text-2xl font-light text-ember-600 italic sm:text-3xl"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-h3">{prop.title}</h3>
                <p className="mt-3 max-w-xl text-lead text-charcoal-600">{prop.body}</p>
                {prop.contentNeeded && (
                  <ContentNeeded className="mt-4">{prop.contentNeeded}</ContentNeeded>
                )}
                {prop.link && (
                  <Link
                    href={prop.link.href}
                    className="group mt-4 inline-flex items-center gap-2 font-medium text-forest-700 underline decoration-forest-700/30 underline-offset-4 transition-colors hover:decoration-forest-700"
                  >
                    {prop.link.label}
                    <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
