/**
 * Fills an empty Sanity dataset with the site's local content (src/content),
 * photos included, so Aluna starts editing from what is live today.
 *
 *   npm run seed                      upload to Sanity (stops if there is content already)
 *   npm run seed -- --replace         overwrite the seeded documents, losing Studio edits
 *   npm run seed -- --dry-run out.json   only write the documents to a file
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN (a token that
 * may write; delete it once the content is in).
 */
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient, type SanityDocumentStub } from "@sanity/client";
import { accommodations } from "@/content/accommodations";
import { activities } from "@/content/activities";
import { addOns } from "@/content/add-ons";
import { clubhousePhotos } from "@/content/clubhouse";
import { facilities } from "@/content/facilities";
import { galleryImages } from "@/content/gallery";
import { siteSettings } from "@/content/site-settings";
import { tentRentals } from "@/content/tent-rentals";
import type { Localized } from "@/i18n/config";
import { sanityApiVersion, sanityDataset, sanityProjectId } from "@/lib/sanity/env";
import type { LocalizedImage, PriceOptionSource } from "@/types/content";

type Doc = SanityDocumentStub & { _id: string };
/** Returns the asset ID of a photo in public/. */
type Upload = (src: string) => Promise<string>;

/** `name` and `nameMs`. The BM twin is left out when it is the same text. */
function text(field: string, value: Localized | undefined) {
  if (!value) return {};
  return { [field]: value.en, ...(value.ms !== value.en && { [`${field}Ms`]: value.ms }) };
}

const contentTypes = [
  "siteSettings",
  "accommodation",
  "tentRental",
  "addOn",
  "facility",
  "activity",
  "clubhousePhoto",
  "galleryImage",
];

/** Sanity needs a stable `_key` on each object in an array. */
const key = (value: string) => createHash("sha1").update(value).digest("hex").slice(0, 12);

const price = ({ price, originalPrice }: Pick<PriceOptionSource, "price" | "originalPrice">) => ({
  price,
  originalPrice,
});

async function buildDocuments(upload: Upload): Promise<Doc[]> {
  const image = async (photo: LocalizedImage, type = "image") => ({
    _type: type,
    asset: { _type: "reference", _ref: await upload(photo.src) },
    ...text("alt", photo.alt),
  });

  const docs: Doc[] = [
    {
      _id: "siteSettings",
      _type: "siteSettings",
      location: siteSettings.location,
      mapsUrl: siteSettings.mapsUrl,
      ...text("travelTime", siteSettings.travelTime),
      checkInTime: siteSettings.checkInTime,
      checkOutTime: siteSettings.checkOutTime,
      whatsapp: siteSettings.whatsapp,
      phone: siteSettings.phone,
      email: siteSettings.email,
      bookingUrl: siteSettings.bookingUrl,
      socialLinks: siteSettings.social,
    },
  ];

  for (const item of accommodations) {
    docs.push({
      _id: `accommodation-${item.slug}`,
      _type: "accommodation",
      ...text("name", item.name),
      slug: { _type: "slug", current: item.slug },
      ...text("summary", item.summary),
      status: item.status,
      coverImage: item.coverImage && (await image(item.coverImage)),
      gallery:
        item.gallery &&
        (await Promise.all(
          item.gallery.map(async (photo) => ({
            _key: key(photo.src),
            ...(await image(photo, "photo")),
          })),
        )),
      features: item.features?.en,
      featuresMs: item.features?.ms,
      pricing: item.pricing?.map((option, i) => ({
        _key: key(`${item.slug}-${i}`),
        _type: "priceOption",
        ...text("label", option.label),
        ...price(option),
      })),
      ...text("priceUnit", item.priceUnit),
      ...text("priceNote", item.priceNote),
      displayOrder: item.displayOrder,
    });
  }

  for (const item of tentRentals) {
    docs.push({
      _id: `tentRental-${item.id}`,
      _type: "tentRental",
      ...text("label", item.label),
      ...price(item),
      displayOrder: item.displayOrder,
    });
  }

  for (const item of addOns) {
    docs.push({
      _id: `addOn-${item.id}`,
      _type: "addOn",
      ...text("name", item.name),
      price: item.price,
      ...text("unit", item.unit),
      ...text("note", item.note),
      displayOrder: item.displayOrder,
    });
  }

  for (const [type, items] of [
    ["facility", facilities],
    ["activity", activities],
  ] as const) {
    for (const item of items) {
      docs.push({
        _id: `${type}-${item.id}`,
        _type: type,
        ...text("name", item.name),
        ...text("description", item.description),
        displayOrder: item.displayOrder,
      });
    }
  }

  for (const [type, items] of [
    ["clubhousePhoto", clubhousePhotos],
    ["galleryImage", galleryImages],
  ] as const) {
    for (const item of items) {
      docs.push({
        _id: `${type}-${path.basename(item.src, ".jpg")}`,
        _type: type,
        image: await image(item),
        ...text("caption", item.caption),
        ...("category" in item && { category: item.category }),
        displayOrder: item.displayOrder,
      });
    }
  }

  return docs;
}

const publicFile = (src: string) => path.join(process.cwd(), "public", src);

async function dryRun(file: string) {
  // The ID Sanity itself gives an asset is built from its hash and size.
  const docs = await buildDocuments(async (src) => {
    const hash = createHash("sha1")
      .update(await readFile(publicFile(src)))
      .digest("hex");
    const { default: manifest } = await import("@/content/generated/image-manifest.json");
    const { width, height } = (manifest as Record<string, { width: number; height: number }>)[src];
    return `image-${hash}-${width}x${height}-jpg`;
  });
  await writeFile(file, JSON.stringify(docs, null, 2));
  console.log(`Wrote ${docs.length} documents to ${file}. Nothing was sent to Sanity.`);
}

async function seed(replace: boolean) {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!sanityProjectId || !token) {
    throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN first.");
  }
  const client = createClient({
    projectId: sanityProjectId,
    dataset: sanityDataset,
    apiVersion: sanityApiVersion,
    token,
    useCdn: false,
  });

  const existing = await client.fetch<number>(
    "count(*[_type in $types])",
    { types: contentTypes },
    { perspective: "raw" }, // drafts too
  );
  if (existing > 0 && !replace) {
    throw new Error(
      `The "${sanityDataset}" dataset already has ${existing} documents, so nothing was changed. ` +
        "Use --replace to overwrite them with the local content.",
    );
  }

  const uploaded = new Map<string, Promise<string>>();
  const docs = await buildDocuments((src) => {
    let asset = uploaded.get(src);
    if (!asset) {
      asset = readFile(publicFile(src))
        .then((file) => client.assets.upload("image", file, { filename: path.basename(src) }))
        .then(({ _id }) => {
          console.log(`Uploaded ${src}`);
          return _id;
        });
      uploaded.set(src, asset);
    }
    return asset;
  });

  // One transaction: either everything is created or nothing is.
  const transaction = client.transaction();
  for (const doc of docs) transaction.createOrReplace(doc);
  await transaction.commit();
  console.log(`Created ${docs.length} documents with ${uploaded.size} photos.`);
}

const args = process.argv.slice(2);
const dryRunAt = args.indexOf("--dry-run");
const run =
  dryRunAt >= 0
    ? dryRun(args[dryRunAt + 1] ?? "sanity-seed.json")
    : seed(args.includes("--replace"));

run.catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
