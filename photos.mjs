import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const files = readdirSync("public/products")
  .filter((n) => /^[a-z-]+-\d+\.(jpe?g|png|webp|avif)$/i.test(n))
  .sort();
const seen = new Set();
const images = files.filter((n) => {
  const hash = createHash("sha256")
    .update(readFileSync("public/products/" + n))
    .digest("hex");
  if (seen.has(hash)) return false;
  seen.add(hash);
  return true;
});
writeFileSync("src/photos.json", JSON.stringify(images, null, 2) + "\n");
