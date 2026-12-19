// Regenerates logo crops, favicons and the social image from brand/logo-original.png.
// The artwork itself is only cropped and scaled, never recoloured.  Run: node scripts/brand-assets.mjs
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const src = "brand/logo-original.png";
const full = await sharp(src).extract({ left: 394, top: 136, width: 726, height: 645 }).png().toBuffer();
await sharp(full).resize({ width: 484 }).png({ compressionLevel: 9 }).toFile("public/images/logo-full.png");
const emblem = await sharp(src).extract({ left: 578, top: 136, width: 378, height: 476 }).png().toBuffer();
await sharp(emblem).resize({ height: 176 }).png({ compressionLevel: 9 }).toFile("public/images/logo-emblem.png");

async function icon(size, radius) {
  const h = Math.round(size * 0.84);
  const mark = await sharp(emblem).resize({ height: h }).png().toBuffer();
  const plate = Buffer.from(`<svg width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#fff"/></svg>`);
  return sharp(plate).composite([{ input: mark }]).png().toBuffer();
}
await writeFile("src/app/icon.png", await icon(192, 36));
await writeFile("src/app/apple-icon.png", await icon(180, 0));
await writeFile("public/icon-512.png", await icon(512, 0));

// favicon.ico with a single embedded 48px PNG
const png = await icon(48, 8);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head[6] = 48; head[7] = 48;
head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12); head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
await writeFile("src/app/favicon.ico", Buffer.concat([head, png]));

// Social sharing image, 1200x630
const photo = await sharp("public/images/services/carpet-cleaning.jpg").resize(660, 630, { fit: "cover" }).toBuffer();
const logo = await sharp(full).resize({ width: 400 }).png().toBuffer();
const bar = Buffer.from('<svg width="8" height="630"><rect width="8" height="630" fill="#2F7FD6"/></svg>');
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
  .composite([{ input: photo, left: 540, top: 0 }, { input: bar, left: 536, top: 0 }, { input: logo, left: 68, top: 138 }])
  .png({ compressionLevel: 9, palette: true, quality: 90 }).toFile("public/images/og-image.png");
