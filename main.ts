import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Kirana — rebuild #2, The Houseplant Out-of-Office.
// Pick: orchid lane (2/404 in field census). No March, no fern, no cactus,
// no photosynthesis, no "forwarded" — the v1 family. Three beats: OOO frame
// (K1), the orchid's own dramatic flower-drop drives the joke (K3), punch
// at the end (K2). 102 chars, gate 120.
// Insertion-only second edit: this line added as a fresh line, nothing removed.
const pick =
  "Out of office. The orchid dropped all nine flowers because you looked at it twice. Your email is next.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
const target = join(outDir, "entry.txt");
writeFileSync(target, pick, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${target} (${pick.length} chars)`);
