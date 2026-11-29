// Fastest Top-10 Word Counter — Node 22, pure stdlib, no dependencies.
//
// Reads the single case file /input/<id>.in and writes the 10 most frequent
// words to /output/<id>.out, one `word count` line each, sorted by count
// descending and by word ascending (byte order) on ties.
//
// A word is a maximal run of ASCII letters a-z/A-Z; everything else is a
// separator. Words are counted case-insensitively and printed lowercase.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

// Per-byte tables: IS_LETTER[b] is 1 for a-z/A-Z, LOWER[b] is the lowercase
// byte (0 for separators). One table lookup per input byte, no branches on
// ranges in the hot loop.
const IS_LETTER = new Uint8Array(256);
const LOWER = new Uint8Array(256);
for (let b = 0; b < 256; b++) {
  if (b >= 65 && b <= 90) {
    IS_LETTER[b] = 1;
    LOWER[b] = b + 32;
  } else if (b >= 97 && b <= 122) {
    IS_LETTER[b] = 1;
    LOWER[b] = b;
  }
}

// Find the case file: /input holds exactly one <id>.in file.
const names = readdirSync("/input");
let inName = "";
for (const n of names) {
  if (n.endsWith(".in")) {
    inName = n;
    break;
  }
}
if (inName === "" && names.length > 0) inName = names[0];
if (inName === "") {
  // No case file: nothing to answer.
  process.exit(0);
}
const id = inName.endsWith(".in") ? inName.slice(0, -3) : inName;
const buf = readFileSync(`/input/${inName}`);
const n = buf.length;

// Count words. The current word's lowercased bytes accumulate in a scratch
// buffer (spec: a word is at most 1000 letters; the buffer grows if a longer
// run ever appears). Each finished word becomes one latin1 string — for
// a-z bytes latin1 and ASCII agree — and is counted in a Map.
const counts = new Map<string, number>();
let scratch = new Uint8Array(1024);
let len = 0;

for (let i = 0; i < n; i++) {
  const b = buf[i];
  if (IS_LETTER[b]) {
    if (len === scratch.length) {
      const bigger = new Uint8Array(scratch.length * 2);
      bigger.set(scratch);
      scratch = bigger;
    }
    scratch[len++] = LOWER[b];
  } else if (len > 0) {
    const word = Buffer.from(scratch.subarray(0, len)).toString("latin1");
    counts.set(word, (counts.get(word) ?? 0) + 1);
    len = 0;
  }
}
if (len > 0) {
  const word = Buffer.from(scratch.subarray(0, len)).toString("latin1");
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

// Keep only the top 10: count descending, word ascending on ties. The
// array stays sorted once full, so the worst entry is always top[9].
const top: Array<[string, number]> = [];
function sortTop(): void {
  top.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
}
for (const [word, count] of counts) {
  if (top.length < 10) {
    top.push([word, count]);
    if (top.length === 10) sortTop();
  } else {
    const worst = top[9];
    if (count > worst[1] || (count === worst[1] && word < worst[0])) {
      top[9] = [word, count];
      sortTop();
    }
  }
}
sortTop();

let out = "";
for (const [word, count] of top) out += `${word} ${count}\n`;

// The output directory is provided by the grader; create it only if missing.
mkdirSync("/output", { recursive: true });
writeFileSync(`/output/${id}.out`, out);
