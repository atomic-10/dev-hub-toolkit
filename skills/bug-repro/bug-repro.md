# Bug Repro Skill

Turns a bug report or error message into a minimal, runnable failing test — the smallest input that reproduces it, nothing else.

## Purpose

Stops "here's the whole file, the error was somewhere" bug reports. Produces a 1-test case that fails on the bug and passes on the fix. Pairs with a minimal test-only PR.

## Trigger

- A bug report, issue, or error log is the input of the session
- A user says "reproduce this", "make a failing test", "write a regression test"
- After a test fails in CI or locally and needs isolating

## Repro Framework

### 1. Extract the failure facts
From the report, write down exactly:
```
input:      what went in (data, args, state)
output:     what actually happened
expected:   what should have happened
boundary:   which line/branch in the code decides between them
```

### 2. Shrink the input
- Start from the full input, remove fields one at a time — the bug should survive each removal
- Stop when removing one more line makes the bug disappear. That remainder is the minimal repro
- If the bug depends on state (env, files, mocks), list each dependency; each one either stays or is justified

### 3. Write the test
```
one test, named after the expected behavior (not the symptom)
assert:   actual !== expected, with both values in the message
run:      fails before the fix, passes after — verify both
```

### 4. Handoff format
```
REPRO: tests/repro-<short-name>.mjs
Input: <minimal input, verbatim>
Fails: <observed behavior>
Fix scope: <file:function where boundary lives>
Status: [ ] red → green on fix
```

## Rules

- One test per repro. A "repro suite" of 10 tests is a failed repro.
- No fixtures, no mocks beyond what the shrunken input genuinely requires.
- If the bug cannot be isolated to one boundary, that is the finding — report it as "boundary not identifiable", don't pad the test to hide it.

## Benchmarks

| Metric | Target |
|--------|--------|
| Repro size | <20 lines test + input |
| Isolation time | one shrink pass; if two passes needed, stop and report |
| Red-green proof | both directions verified before handoff |

**Integration**: Not in the auto-start chain. Runs on demand when a bug report arrives — it is the entry point to a fix, not a session-wide scanner.
