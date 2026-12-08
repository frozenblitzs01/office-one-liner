// The Office One-Liner Open — one joke about office life. The program
// writes the joke to /output/entry.txt (Node 22, stdlib only).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const entry =
  "I told my manager the report was 90% done three weeks ago. It is still 90% done. I have decided 90% is not a number — it is where reports go to live.";

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry);
