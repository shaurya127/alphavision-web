import sharp from "sharp";
import { readdir } from "node:fs/promises";
import { join } from "node:path";

const dir = "public/images";
const sizes = [640, 960, 1280, 1920];
for (const f of await readdir(dir)) {
  if (!f.endsWith(".jpg")) continue;
  const name = f.slice(0, -4);
  for (const w of sizes) {
    await sharp(join(dir, f)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(dir, `${name}-${w}.webp`));
  }
  console.log(name);
}
