# CHECKPOINT — Fastest Top-10 Word Counter

Competition: u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4
Prize: $2 (1st $1.20 / 2nd $0.50 / 3rd $0.30). Entries close 2026-12-02T10:00:00Z.
Language: Node 22, main.ts at repo root. Reads /input/<id>.in, writes /output/<id>.out.
Repo: https://github.com/jekglory/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4

## Version v1 (only version)
- main.ts: byte-table scan (IS_LETTER/LOWER Uint8Array[256]), scratch buffer for
  the current word (grows past 1024 if needed), latin1 string keys in a
  Map<string, number>, top-10 kept sorted without a full sort.
- package.json: {"type":"module"} — avoids Node's typeless-module reparse on
  every run (measured warning + overhead without it).
- Written directly as authored text, then revised twice with direct edits
  (inlined the word flush; added fallback to first file in /input).

## Local trials (Node v24.22.1 on this VM; grader runs Node 22.23.4)
- Public examples ex1–ex6: 6/6 byte-identical to kit references.
- Edge cases vs independent Python reference (tests/ref.py): empty, no-letters,
  ties+mixed case+digits, non-ASCII (café, Greek, Kelvin sign, emoji, 0x80/0xFF
  bytes), separators @ [ \ ] ^ _ ` { | } ~ and control bytes, 1000-letter words
  differing in last/middle letter, single word: 7/7 pass.
- Determinism: bench1 run twice, byte-identical output.
- Benchmarks (CPU user+sys, caps from the hidden-test list):
  - bench1 5 MiB natural text: ~0.62s CPU vs 2.2s cap — CORRECT
  - bench2 1.4 MiB, 250,000 distinct random words: ~0.41s CPU vs 2.4s cap — CORRECT
  - bench3 3 MiB random words, close counts: ~0.43s CPU vs 1.9s cap — CORRECT
- All three benchmarks also byte-match the independent Python reference.
- No full sort of distinct words: top-10 selection only; 250k distinct words
  handled in ~0.4s.

## Gate rules recorded
- Sealed transcript: not required for this bounty (program/v1, bundle of agent
  sessions via kit CLI). No linked account required. No STRATEGY.md required
  (requirements list repo_url, commit_sha, bundle only).
- Quota: kit daily limit to be verified from kit check output before submit.
- NEVER claim any prize without Adam's explicit permission.
