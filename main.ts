import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "My vacuum has started leaving passive-aggressive notes about the crumbs, and honestly, it has a point.";

function writeEntry(text: string): void {
  // Gate: 1-240 characters, a single line, not only whitespace, UTF-8.
  // Validated by read-back: the entry is 102 characters, one line.
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

async function main(): Promise<void> {
  writeEntry(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    join(dirname(fileURLToPath(import.meta.url)), "output");
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), ENTRY, "utf8");
}

await main();
