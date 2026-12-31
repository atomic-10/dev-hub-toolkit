# Release Gate Skill

Blocks any publish/package/ship action until the toolkit's quality gates pass: tests, benchmark regression, cross-platform compatibility, and lint.

## Purpose

Replaces the manual "is this ready to ship?" check with a single deterministic gate. Nothing gets published, packed, or released while any gate is red.

## Trigger

- Before running `npm publish`, `npm pack`, or any release workflow
- Before pushing a tag or creating a release
- When a session's goal is "ship it" / "make it releasable"

## Gate Sequence (all must pass, in order)

```
1. Tests:        npm test                     # structure + integrity checks
2. Benchmark:    npm run bench                 # compare vs baseline; fail on regression >10%
3. Compatibility: npm run validate             # cross-platform matrix (Claude Code / Codex / Opencode / Cursor)
4. Lint:         npm run lint                 # eslint clean
5. Docs:         README problem table matches actual skills/ and tools/ on disk
```

## Report Format

```
RELEASE GATE REPORT
─────────────────────────────
[PASS] tests            22/22
[FAIL] benchmark        quality-review: 12ms → 15ms (+25%, limit 10%)
[PASS] compatibility    4/4 platforms
[PASS] lint             0 errors
─────────────────────────────
VERDICT: BLOCKED — fix benchmark regression before shipping
```

## Rules

- One gate failing = BLOCKED. No overrides, no "just this once".
- A gate that cannot run (missing tool) is reported as SKIPPED, not silently dropped — release requires an explicit skip decision.
- Keep the gate list in this file only; do not duplicate it into CI configs or other skills.

## Benchmarks

| Metric | Target |
|--------|--------|
| Gate run time | <10s (tests+lint), bench varies by iterations |
| False blocks | 0 — every FAIL must point at a fixable item |
| User prompts | 0 — gate runs, report prints, decision is explicit |

**Integration**: Runs on demand (not in the auto-start chain). It is the last skill before any publish action; the chain stays idea-analyzer → code-optimizer → quality-review → security-audit → **release-gate**.
