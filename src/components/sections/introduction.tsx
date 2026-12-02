import Image from "next/image";
import { siteConfig } from "@/config/site";
import { localImage } from "@/lib/images";

const tentImage = localImage(
  "/assets/aluna/campsite/path-to-the-bell-tent.jpg",
  "A paved path through shady trees leading to a white bell tent on the lawn",
);
const viewImage = localImage(
  "/assets/aluna/campsite/palms-and-mountain-view.jpg",
  "Coconut palms and green lawns at Aluna with forested hills behind",
);

const atAGlance = [
  { label: "Camping & clubhouse", value: "Open now" },
  { label: "From Kuala Lumpur", value: siteConfig.travel.fromKualaLumpur.replace(/^about /, "~") },
  { label: "Cabins & caravans", value: "Coming soon" },
];

export function Introduction() {
  return (
    <section
      id="intro"
      aria-labelledby="intro-title"
      className="overflow-hidden bg-cream-50 section-y"
    >
      <div className="container-page grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="reveal">
            <p className="mb-4 eyebrow text-ember-700">Welcome to Aluna</p>
            <h2 id="intro-title" className="text-h1">
              A little closer <em className="font-light">to nature.</em>
            </h2>
            <div className="mt-6 space-y-4 text-lead text-charcoal-600">
              <p>
                Aluna Campsite is a campsite in Lenggeng, Negeri Sembilan, set among coconut palms
                and open lawns with forested hills on the horizon. Camp with Basic Camp or Luxe
                Camp, or stay in the clubhouse.
              </p>
              <p>
                Come for a quiet weekend, your very first night under canvas, or simply a slower
                pace for a day or two.
              </p>
            </div>
          </div>

          <dl className="mt-10 grid reveal grid-cols-1 border-t border-(--border) sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {atAGlance.map((item) => (
              <div key={item.label} className="border-b border-(--border) py-4 sm:pr-4">
                <dt className="text-sm text-charcoal-500">{item.label}</dt>
                <dd className="mt-1 font-serif text-lg">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Asymmetric image pair */}
        <div className="relative lg:col-span-7 lg:pl-8">
          <div className="relative aspect-4/5 reveal-image overflow-hidden rounded-2xl shadow-lift sm:aspect-3/2 lg:aspect-4/5 xl:aspect-[5/5.4]">
            <Image
              src={tentImage.src}
              alt={tentImage.alt}
              fill
              placeholder="blur"
              blurDataURL={tentImage.blurDataURL}
              sizes="(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 100vw"
              className="object-cover object-[40%_60%]"
            />
          </div>
          <div className="absolute -bottom-10 -left-2 hidden w-[44%] reveal-image overflow-hidden rounded-xl border-[6px] border-cream-50 shadow-lift sm:block lg:-left-6">
            <Image
              src={viewImage.src}
              alt={viewImage.alt}
              width={viewImage.width}
              height={viewImage.height}
              placeholder="blur"
              blurDataURL={viewImage.blurDataURL}
              sizes="(min-width: 1024px) 300px, 44vw"
              className="aspect-4/3 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
