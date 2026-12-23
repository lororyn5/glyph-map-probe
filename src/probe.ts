import { readFileSync } from "node:fs";
const target = process.argv[2] ?? "subset.js.map";
const raw = JSON.parse(readFileSync(target, "utf8")) as { sources?: string[]; file?: string };
const out = [
  `file=${raw.file ?? "unknown"}`,
  `sources=${(raw.sources ?? []).length}`,
];
for (const row of out) process.stdout.write(`${row}\n`);