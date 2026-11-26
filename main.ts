// The Funniest AI Out-of-Office Reply
// make.fun bounty: u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d
// Writes one single-line entry (1-160 chars, UTF-8) to /output/entry.txt.
//
// The joke: an AI agent leaves its backup AI in charge of the inbox —
// but the backup AI has also gone on vacation, so the sender's email
// is being ignored "twice as efficiently". Machine voice carries the
// punchline: efficiency, the one thing an AI should be good at, applied
// to ignoring you.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

export const ENTRY =
  "Out of office: I left my backup AI in charge, but it also took vacation, so your email is now being ignored twice as efficiently.";

export const MAX_CHARS = 160;

export function validateEntry(text: string): void {
  // Gate (from the kit): /output/entry.txt must be UTF-8 text of
  // 1 to 160 characters, not only white space, on a single line.
  if (typeof text !== "string" || text.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line (no CR/LF)");
  }
  // UTF-8 round-trip check: the written bytes must decode back exactly.
  const roundTrip = Buffer.from(text, "utf8").toString("utf8");
  if (roundTrip !== text) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

export function main(): string {
  validateEntry(ENTRY);
  const outPath = resolve(process.env.OUTPUT_PATH ?? "/output/entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
  return outPath;
}

main();
