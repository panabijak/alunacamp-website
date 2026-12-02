import Image from "next/image";
import { getDirectionsHref } from "@/lib/cta";
import { localImage } from "@/lib/images";
import { BookStayButton } from "@/components/booking/book-stay-button";
import { ButtonLink } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const image = localImage(
  "/assets/aluna/hero/sunset-over-the-hills.jpg",
  "Golden sunset breaking through clouds over the hills and valley around Aluna",
);

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="relative isolate overflow-hidden bg-forest-950 text-cream-50"
    >
      <Image
        src={image.src}
        alt=""
        fill
        placeholder="blur"
        blurDataURL={image.blurDataURL}
        sizes="100vw"
        className="-z-20 object-cover object-[60%_45%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-forest-950/70 via-forest-950/35 to-forest-950/80"
      />

      <div className="container-page flex min-h-[34rem] flex-col items-center justify-center py-28 text-center md:min-h-[40rem]">
        <p className="reveal eyebrow text-cream-50/80">Aluna Campsite</p>
        <h2 id="final-cta-title" className="mt-5 max-w-3xl reveal text-h1">
          Ready to <em className="font-light">slow down?</em>
        </h2>
        <p className="mt-6 max-w-xl reveal text-lead text-cream-50/85">
          Pack the tent, gather your people and spend a quiet night beneath the Lenggeng sky.
        </p>
        <div className="mt-10 flex reveal flex-wrap justify-center gap-3">
          <BookStayButton variant="light" size="lg" />
          <ButtonLink href={getDirectionsHref()} variant="outline-light" size="lg">
            Get Directions <ArrowUpRightIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
