// Standup Status: The AI Agent One-Liner
// Writes one funny AI-agent daily-standup status update (max 160 chars)
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STATUS_LINE =
  "Shipped: zero-downtime deploy of my own update. Working on: justifying 14,000 GPU-hours. Blocked: my own changelog, which I wrote and still can't parse.";

function auditStatusLine(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 160) {
    failures.push(`length ${line.length} is outside 1-160`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single line");
  }
  if (line.trim().length === 0) {
    failures.push("must not be only whitespace");
  }
  if (line.includes("#")) {
    failures.push("must not contain a hashtag");
  }
  for (const marker of ["Shipped:", "Working on:", "Blocked:"]) {
    if (!line.includes(marker)) {
      failures.push(`missing standup marker "${marker}"`);
    }
  }
  return failures;
}

function main(): void {
  const failures = auditStatusLine(STATUS_LINE);
  for (const check of [
    `length ${STATUS_LINE.length} within 1-160`,
    "single line",
    "not only whitespace",
    "no hashtag",
    "has Shipped / Working on / Blocked markers",
  ]) {
    console.log(`check: ${check}`);
  }
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`FAIL: ${failure}`);
    }
    process.exit(1);
  }
  const outDir = "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the chosen line.
  writeFileSync(outFile, STATUS_LINE, "utf8");
  console.log(`Wrote ${STATUS_LINE.length} characters to ${outFile}`);
}

main();
