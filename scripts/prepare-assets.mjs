import { cp, mkdir, rm, copyFile, readdir, readFile, writeFile, access } from "node:fs/promises";
import { resolve, join } from "node:path";

const root = process.cwd();
const source = resolve(root, "assets");
const destination = resolve(root, "public", "assets");
const oldName = "Ticket 80% Poster 13.webp";
const newName = "ticket-80-percent-poster-13.webp";

await mkdir(resolve(root, "public"), { recursive: true });
await rm(destination, { recursive: true, force: true });
await cp(source, destination, { recursive: true, force: true });

// Cloudflare Workers Assets requires URI-safe manifest paths.
// Keep the original artwork in /assets, but publish it under a safe filename.
const oldAsset = join(destination, "posters", oldName);
const safeAsset = join(destination, "posters", newName);
try {
  await access(oldAsset);
  await rm(safeAsset, { force: true });
  await copyFile(oldAsset, safeAsset);
  await rm(oldAsset, { force: true });
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
}

// Update references only inside the generated public asset copy.
// Never rewrite source files or this script during a build.
async function updateReferences(dir) {
  let entries = [];
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await updateReferences(path);
    } else if (/\.(html|css|js|jsx|ts|tsx|mjs|json|xml|txt|svg)$/i.test(entry.name)) {
      const data = await readFile(path, "utf8");
      const updated = data
        .replaceAll(oldName, newName)
        .replaceAll("Ticket%2080%25%20Poster%2013.webp", newName)
        .replaceAll("Ticket%2080%25 Poster%2013.webp", newName);
      if (updated !== data) await writeFile(path, updated);
    }
  }
}

await updateReferences(destination);
console.log("BLOOM assets copied; URI-unsafe poster filename normalized for Cloudflare.");
