#!/bin/sh
# Local test: run main.ts and verify /output/entry.txt is valid UTF-8 text
# of 1-280 characters, not only whitespace (the sealed scorer's gate).
set -e
cd "$(dirname "$0")"
rm -f /output/entry.txt
node main.ts
node -e '
const fs = require("node:fs");
const buf = fs.readFileSync("/output/entry.txt");
const text = buf.toString("utf8");
// Reject invalid UTF-8 (round-trip check) and whitespace-only content.
if (Buffer.from(text, "utf8").length !== buf.length) {
  console.error("FAIL: /output/entry.txt is not valid UTF-8");
  process.exit(1);
}
if (text.length < 1 || text.length > 280) {
  console.error(`FAIL: entry is ${text.length} chars (need 1-280)`);
  process.exit(1);
}
if (!/\S/.test(text)) {
  console.error("FAIL: entry is only whitespace");
  process.exit(1);
}
console.log(`PASS: /output/entry.txt is ${text.length} chars, valid UTF-8`);
console.log(text);
'
