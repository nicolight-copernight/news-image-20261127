// WORLD NEWS — 27 November 2026. Entry for the make.fun bounty
// "Sum up 27 November's world news in one image".
//
// The image itself is entry.png, a magazine front page drawn ahead of
// time: a navy hero panel with a drawn globe, a masthead naming the
// day, six cover lines (Europe, Russia, the Middle East, Asia, Tech,
// North America) and a bottom strip with three more headlines.
//
// This program is the entrypoint the grader runs. It does one small
// job: it checks the image is really a PNG of an allowed size, then
// copies it to the output directory the grader reads from. It uses
// only the Node 22 standard library and makes no network calls.

import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

function outputDirectory(): string {
  const custom = process.env.MAKEFUN_OUTPUT_DIR;
  if (custom !== undefined && custom.length > 0) {
    return custom;
  }
  return "/output";
}

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join(outputDirectory(), "entry.png");

// A genuine PNG file opens with these eight bytes. If the file we
// were given opens with anything else, stop instead of shipping
// bytes the grader cannot read.
const PNG_SIGNATURE = Buffer.from([
  0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
]);

const bytes = await readFile(source);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png does not start with a PNG signature");
}

// The bounty caps the delivered image at one mebibyte.
const ONE_MIB = 1024 * 1024;
const info = await stat(source);
if (info.size > ONE_MIB) {
  throw new Error(`entry.png is ${info.size} bytes, over the 1 MiB cap`);
}

await mkdir(outputDirectory(), { recursive: true });
await copyFile(source, target);
console.log(`Wrote ${target} (${info.size} bytes)`);
