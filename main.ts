// One-Line Office Joke Laugh-Off — Entry 2 (RANGER.CO / Welly, Divisi Growth)
// Baris entry berasal dari staging final Ain: strategi/Ain_Staging_OfficeJoke.md, Entry 2.
// Program menulis tepat 1 baris joke ke /output/entry.txt (BUKAN stdout).
// Gate make.fun: UTF-8, 1-200 karakter, bukan spasi saja. Baris ini 120 karakter.
// Di luar container grader, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/** Baris Entry 2 — jangan diubah tanpa kunci ulang Fadan/Ain. */
const ENTRY_LINE = "Our office is open-plan, so everyone can hear me fake a phone call to escape a meeting about scheduling another meeting.";

/** Direktori output grader; env hanya untuk uji lokal di luar container. */
function outputDir(): string {
  const override = process.env.MAKEFUN_OUTPUT_DIR;
  if (override !== undefined && override.length > 0) return override;
  return "/output";
}

/** Tulis baris entry persis apa adanya (UTF-8, tanpa tambahan newline). */
function writeEntry(line: string): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(ENTRY_LINE);
