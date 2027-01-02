// Splits assets/devicons-sprite.svg (3.5 MB, ~1,700 icons) into one file per
// icon under public/devicons/. Any slug can be picked in Sanity, but visitors
// only download the icons a page actually shows. Runs before dev and build.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";

const source = new URL("../assets/devicons-sprite.svg", import.meta.url);
const outDir = new URL("../public/devicons/", import.meta.url);

const sprite = await readFile(source, "utf8");
const symbols = sprite.match(/<symbol\b[\s\S]*?<\/symbol>/g) ?? [];
if (symbols.length === 0) throw new Error("No icons found in the devicons sprite");

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

await Promise.all(
  symbols.map((symbol) => {
    const slug = symbol.match(/^<symbol\b[^>]*\bid="([\w.-]+)"/)?.[1];
    if (!slug) throw new Error(`Icon without a usable id: ${symbol.slice(0, 80)}`);
    const svg = symbol
      .replace(/^<symbol\b/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"')
      .replace(/<\/symbol>$/, "</svg>");
    return writeFile(new URL(`${slug}.svg`, outDir), svg);
  })
);

console.log(`Wrote ${symbols.length} icons to public/devicons/`);
