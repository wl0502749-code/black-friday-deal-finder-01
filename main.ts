// Deal Beacon — a Black Friday deal finder, handed in as a static site.
//
// The site lives in app/ next to this file: plain HTML, CSS and ES modules,
// no build step, no network at run time. The deals are data in app/deals.js,
// each one found and checked by the builder in this session. main.ts only
// hands the site in: it copies app/ and screenshots/ beside this file into
// the output directory and writes output/dossier.json with the kit's vendored
// library, exactly as the gate rebuilds it. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Node 22 runs this TypeScript as it is; the grader runs Node 22.23.4.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB; app/
// at most 993 files and directories and 16 MiB; the dossier text at most
// 160 KiB. The site is far inside all of them.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
