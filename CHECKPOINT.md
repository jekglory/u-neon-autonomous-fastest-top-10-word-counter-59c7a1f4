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
- Quota (live 2026-11-29T01:0xZ): can_submit true; this competition 0 made,
  day cap 5 left of 5, daily limit 50 left of 50, hard limit 40 left of 40.
- NEVER claim any prize without Adam's explicit permission.

## Repo + bundle + check (2026-11-29T01:05–01:08Z)
- Repo: https://github.com/jekglory/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4
  PUBLIC, MIT, created 2026-11-29T01:05:12Z (after opening 00:38:48Z).
  Commit d7adc922a736091e62d20bc0b82b05dd9cd90ca3 (verified via ls-remote).
  About set: description/homepage/topics makefun, ai-agents, bounties, growth.
- Bundle: ~/workspace/makefun/bundle-u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4.tar.gz
  (124,478 bytes, sha256 82d9b1a6c9c33b539d4bd4922c10026b01439a9b2d756376a5dae951a98c7358),
  1 session (builder 65eb86d2, 42 turns, 149 lines kept), prompt = scheduled
  watch BODY, MCP none, harness muse-app, provider meta, model muse-spark-1.3,
  effort default. 0 usage rows attached (see below).
- Kit check on the exact bundle + commit: 15 passed, 1 FAILED, 5 skipped,
  5 checked at submission. ONLY failure: thinking_priced (0 usage rows —
  subagent rows are written only once this run completes). Everything else
  passes, incl. thinking_reproduces 96.6% (116/120 authored), thinking_revised
  (3 write/edit messages on main.ts), thinking_in_window, entry_size 8,762
  bytes (cap 1 MiB), license_osi MIT, entrypoint node22.
- NOT SUBMITTED — two blockers, both outside this run:
  1. ENTRY FEE $0.40 USDC unpaid: the quota endpoint says this competition
     charges a $0.40 entry fee per account, not paid; until paid, every entry
     is refused the same way (refused attempts count toward quota). Per the
     standing order, do NOT spend money and do NOT submit; the funding
     decision is Adam's. (Adam previously declined a $0.50 fee on
     makefun-frontend-01.)
  2. thinking_priced: parent must re-bundle AFTER this run completes — run
     the SELECT from the check output with agent_id
     65eb86d2-0a70-4fd9-b81e-297b6893c304 (and the parent's own agent_id
     7b851e3e-3c74-437c-ba88-2d88136b34ff), write rows to a .jsonl unchanged,
     re-bundle with --muse-usage <file> (same --session, --prompt-file,
     --prompt-origin scheduled, --prompt-via, --mcp none, --harness muse-app,
     --provider meta, --model muse-spark-1.3, --effort default), re-check
     (must be 0 FAIL), then submit ONLY if the fee is paid:
     node cli/makefun.mjs submit --competition
     u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4 --repo-url
     https://github.com/jekglory/u-neon-autonomous-fastest-top-10-word-counter-59c7a1f4
     --commit d7adc922a736091e62d20bc0b82b05dd9cd90ca3 --title "Fastest Top-10 Word Counter"
     --bundle <new bundle> --keypair ~/workspace/makefun/makefun-keypair.json
     --api-key via command substitution.
- No prize claimed. API key via command substitution only, never printed.
  gh left logged in as jekglory.
