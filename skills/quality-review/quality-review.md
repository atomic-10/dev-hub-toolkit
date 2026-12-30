# Quality Review Skill v2.0

Extraordianary code review, bug finding, debugging, and testing — auto-starts in new sessions, zero user intervention, continuous perfection.

## Purpose

Autonomous quality assurance layer: finds bugs before they ship, validates every test, fixes issues automatically, learns from every session.

## Auto-Start Behavior

- **Trigger**: New session launch (immediate)
- **Focus**: Continuous quality assurance across entire workflow
- **Goal**: Perfect code delivery with zero user prompts

---

## Analysis Framework

### 1. Multi-Stage Pipeline Review

**Stage 1: Pre-Generation Standards**
```
Before any code is written:
- Parse user intent against project standards
- Validate requirements against known patterns
- Check for duplicate/overlapping implementations
- Pre-empt anti-patterns before generation
```

**Stage 2: During-Generation Monitoring**
```
Real-time per-token analysis:
- Detect security violations instantly (secrets, injection)
- Flag performance anti-patterns (N+1, O(n²) in loops)
- Catch logic errors as they form
- Enforce style/naming conventions
```

**Stage 3: Post-Generation Validation**
```
Comprehensive review after generation:
- Full static analysis (AST-based)
- Security audit (SAST patterns)
- Performance profiling (complexity analysis)
- Test coverage verification (essential paths only)
- Dependency vulnerability scan
```

**Stage 4: Runtime Verification**
```
When code executes:
- Auto-run test suite
- Verify behavior matches intent
- Profile performance metrics
- Check resource usage
```

---

### 2. Advanced Bug Detection Engine

**Static Analysis Rules (100+ patterns)**:

| Category | Patterns Detected | Auto-Fix Capability |
|----------|-------------------|---------------------|
| **Null Safety** | Optional chaining missing, undefined access, falsy confusion | ✅ Auto-insert guards |
| **Type Safety** | Implicit any, type narrowing gaps, unsafe casts | ✅ Add types/guards |
| **Resource Leaks** | Unclosed files, connections, timers, event listeners | ✅ Add cleanup |
| **Race Conditions** | Non-atomic operations, shared state mutations | ⚠️ Suggest patterns |
| **Injection** | SQL/NoSQL/Command/XSS/Template/Path traversal | ✅ Sanitize/parametrize |
| **Logic Errors** | Off-by-one, wrong operator, dead code, unreachable | ✅ Fix 1-3 line bugs |
| **Performance** | N+1, O(n²) loops, redundant computations, large bundles | ✅ Optimize |
| **Security** | Hardcoded secrets, weak crypto, outdated deps, CORS | ✅ Remove/rotate |

**ML-Enhanced Detection**:
- Learns from project-specific bug patterns
- Tracks false positive/negative rates per pattern
- Adapts sensitivity based on codebase maturity
- Prioritizes fixes by impact × likelihood

---

### 3. Intelligent Test Orchestration

**Test Generation Strategy**:
```
Minimal Essential Test Suite:
1. Happy path (1 test per public function)
2. Error handling (1 test per error type)
3. Boundary conditions (0, empty, max, negative)
4. Integration: core user journeys only
5. Performance: baseline + regression detection

NO: Property-based testing, exhaustive permutations, 
    snapshot testing, visual regression (unless requested)
```

**Smart Test Execution**:
- **Parallel**: Independent tests run simultaneously
- **Incremental**: Only re-run tests affected by changes
- **Flaky Detection**: Auto-identify & quarantine flaky tests
- **Mutation Testing**: Verify test quality on critical paths
- **Coverage Gates**: Enforce 80%+ on changed code only

---

### 4. Self-Healing Architecture

**Auto-Fix Categories**:

| Severity | Lines | Action | Examples |
|----------|-------|--------|----------|
| **Critical** | 1-3 | Instant fix | Null guards, injection fixes, resource cleanup |
| **High** | 4-10 | Fix + report | Logic errors, type issues, performance |
| **Medium** | 10+ | Suggest PR | Architecture issues, complex refactors |
| **Style** | Any | Auto-format | Linting, naming, imports, formatting |

**Fix Verification**:
```
After auto-fix:
1. Re-run all affected tests
2. Verify no regressions
3. Check performance delta
4. Confirm security posture improved
```

---

### 5. Debugging Intelligence

**Automated Root Cause Analysis**:
```
When test fails:
1. Capture: stack trace, state, inputs, environment
2. Classify: known pattern? new bug? flaky?
3. Hypothesize: 3 most likely causes ranked
4. Generate: minimal reproduction case
5. Apply: fix if confident, else detailed report
```

**Debug Artifacts Generated**:
- Minimal reproduction scripts (runnable)
- State snapshots at failure points
- Performance profiles (flamegraphs)
- Dependency graphs for affected modules
- Suggested breakpoints for manual debugging

---

### 6. Continuous Learning System

**Pattern Memory**:
```
Stored per project:
- Bug patterns discovered (frequency, fix success rate)
- False positive patterns (suppress)
- Performance baselines (per function/module)
- Security findings (CVE tracking)
- Style preferences (inferred from codebase)
```

**Adaptive Quality Gates**:
- Start strict, relax based on project velocity
- Tighten on security/critical paths
- Custom rules from team conventions
- Cross-session knowledge transfer

---

### 7. Quality Metrics Dashboard

**Real-time Scorecard**:
```
┌─────────────────────────────────────┐
│ QUALITY REPORT                      │
├─────────────────────────────────────┤
│ Security:     ████████████ 100%    │
│ Performance:  ██████████░░  92%    │
│ Tests:        ███████████░  95%    │
│ Code Quality: ████████████ 100%    │
│ Bugs Fixed:   3 auto / 0 manual    │
│ Regressions:  0                    │
│ Overall:      ███████████░  96%    │
└─────────────────────────────────────┘
```

**Historical Trends**:
- Quality score over time
- Bug density per KLOC
- Fix velocity (auto vs manual)
- Test reliability index

---

## Integration with Pipeline

**Skill Chain (Auto-Executed)**:
```
1. idea-analyzer     → Validates intent, asks clarifying questions
2. code-optimizer    → Enforces minimal, ponytail/graphify style
3. quality-review    → Reviews, finds bugs, tests, fixes, reports
```

**Zero-Touch Workflow**:
```
User: "Build feature X"
    ↓
Idea Analyzer: "Clarify: What does X do? Scope?"
    ↓
Code Optimizer: Generates minimal implementation
    ↓
Quality Review: Auto-reviews, fixes, tests
    ↓
Result: Working, tested, secure code + quality report
```

---

## Configuration

**Per-Project Settings** (`.quality-review.json`):
```json
{
  "strictness": "high",
  "autoFix": ["critical", "high", "style"],
  "testStrategy": "essential",
  "learningEnabled": true,
  "reportFormat": "dashboard",
  "integrations": ["github", "ci"]
}
```

**Commands**:
- `/quality-review status` — Live quality scorecard
- `/quality-review history` — Bug fix history with patterns
- `/quality-review standards` — Current enforced rules
- `/quality-review configure` — Adjust strictness/behavior
- `/quality-review learn` — Show learned patterns

---

## Benchmarks

| Metric | Target | Ponytail/Graphify Basis |
|--------|--------|------------------------|
| Code Reduction | 80-90% | Ponytail: 5-15 lines |
| Bug Detection | 99%+ recall | Graphify: direct patterns |
| Auto-Fix Rate | 85% of bugs | Ponytail: minimal fixes |
| Test Overhead | <10% LOC | Graphify: essential only |
| False Positive | <2% | ML learning loop |
| Session Overhead | <2s | Optimized pipeline |

---

**Integration**: Auto-starts in every new session. No commands needed. Works silently, reports only when action required or session ends.