#!/usr/bin/env node
/**
 * Aluna asset pipeline.
 *
 * 1. Optimises original photos dropped into `assets-source/<folder>/`
 *    (git-ignored) and writes web-ready JPEGs to `public/assets/aluna/<folder>/`:
 *    - auto-rotated, converted to sRGB
 *    - resized (hero: 2560px long edge, everything else: 2048px)
 *    - ALL metadata stripped (EXIF, GPS location, camera serials)
 * 2. Scans `public/assets/aluna/**` and regenerates
 *    `src/content/generated/image-manifest.json` with the width, height and a
 *    tiny blur placeholder for every image, so components never hardcode sizes.
 *
 * Usage: npm run assets
 */
import { mkdir, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE_DIR = path.join(ROOT, "assets-source");
const PUBLIC_DIR = path.join(ROOT, "public", "assets", "aluna");
const MANIFEST = path.join(ROOT, "src", "content", "generated", "image-manifest.json");

const FOLDERS = ["hero", "campsite", "gallery", "facilities"];
const MAX_EDGE = { hero: 2560, default: 2048 };
const INPUT_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff", ".heic", ".heif"]);

const slugify = (name) =>
  name
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function processSources() {
  if (!(await exists(SOURCE_DIR))) {
    console.log("No assets-source/ folder — skipping optimisation step.");
    return;
  }
  for (const folder of FOLDERS) {
    const dir = path.join(SOURCE_DIR, folder);
    if (!(await exists(dir))) continue;
    const outDir = path.join(PUBLIC_DIR, folder);
    await mkdir(outDir, { recursive: true });
    for (const file of await readdir(dir)) {
      if (!INPUT_EXT.has(path.extname(file).toLowerCase())) continue;
      const maxEdge = MAX_EDGE[folder] ?? MAX_EDGE.default;
      const out = path.join(outDir, `${slugify(file)}.jpg`);
      await sharp(path.join(dir, file))
        .rotate() // apply EXIF orientation before metadata is dropped
        .resize({ width: maxEdge, height: maxEdge, fit: "inside", withoutEnlargement: true })
        .toColourspace("srgb")
        .jpeg({ quality: 78, mozjpeg: true, progressive: true })
        .toFile(out); // sharp drops metadata unless .withMetadata() is called
      console.log(`optimised ${folder}/${file} -> ${path.relative(ROOT, out)}`);
    }
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  );
  return files.flat();
}

async function buildManifest() {
  const files = (await walk(PUBLIC_DIR)).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).sort();
  const manifest = {};
  for (const file of files) {
    const image = sharp(file);
    const { width, height } = await image.metadata();
    const blur = await image
      .clone()
      .resize(16, 16, { fit: "inside" })
      .jpeg({ quality: 50 })
      .toBuffer();
    const src = "/" + path.relative(path.join(ROOT, "public"), file).split(path.sep).join("/");
    manifest[src] = {
      width,
      height,
      blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    };
  }
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`manifest: ${files.length} images -> ${path.relative(ROOT, MANIFEST)}`);
}

await processSources();
await buildManifest();
