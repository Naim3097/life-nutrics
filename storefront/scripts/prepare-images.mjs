// Prepares storefront imagery from the source assets in ../Assets.
// Run with:  npm run images
// The source files are small (447-554 px), so each is resampled to 2x with
// Lanczos and lightly sharpened. next/image then serves AVIF/WebP per device.
import sharp from "sharp";
import path from "node:path";
import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const src = path.resolve(root, "..", "Assets");
const out = path.join(root, "public", "images");
const app = path.join(root, "src", "app");
await mkdir(out, { recursive: true });

const upscale = (file, size) =>
  sharp(path.join(src, file))
    .resize(size, size, { kernel: "lanczos3", fit: "cover" })
    .sharpen({ sigma: 0.6, m1: 0.4, m2: 1.2 });

// Product on podium (square, gallery + hero).
await upscale("Nutrika.jpg", 894)
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(out, "nutrika-podium.jpg"));

// Hero crop of the podium shot, starting below the printed logo (6:5).
await sharp(path.join(src, "Nutrika.jpg"))
  .extract({ left: 5, top: 78, width: 438, height: 365 })
  .resize(894, 744, { kernel: "lanczos3" })
  .sharpen({ sigma: 0.6, m1: 0.4, m2: 1.2 })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(out, "nutrika-hero.jpg"));

// Lifestyle shot: box and sachet (square, gallery + ritual section).
await upscale("Nutrika 2.jpg", 1108)
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(path.join(out, "nutrika-lifestyle.jpg"));

// Social share image (1200x630), cropped from the podium shot below the logo.
const og = await sharp(path.join(src, "Nutrika.jpg"))
  .extract({ left: 0, top: 150, width: 447, height: 235 })
  .resize(1200, 630, { kernel: "lanczos3", fit: "cover" })
  .jpeg({ quality: 84, mozjpeg: true })
  .toBuffer();
await sharp(og).toFile(path.join(app, "opengraph-image.jpg"));
await sharp(og).toFile(path.join(app, "twitter-image.jpg"));

console.log("Images written to public/images and src/app");
