// Decodes gallery WebP images stored as base64 text (.webp.b64.txt) into
// real .webp files in public/work/gallery before `next build`.
// The base64 storage exists because the GitHub connector used to add these
// photos only pushes UTF-8 text files, not binaries. Once real .webp files
// are committed directly, delete the .b64.txt files and this script, and
// restore the build script to plain `next build`.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "public", "work", "gallery");
let count = 0;

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) {
      walk(path);
    } else if (entry.endsWith(".webp.b64.txt")) {
      const base64 = readFileSync(path, "utf8").replace(/\s/g, "");
      writeFileSync(path.replace(/\.b64\.txt$/, ""), Buffer.from(base64, "base64"));
      count += 1;
    }
  }
}

walk(root);
console.log(`Decoded ${count} gallery images to WebP.`);
