# Code Optimizer Skill

Prevents AI from generating excessive code by analyzing against system benchmarks (ponytail/graphify) and suggesting minimal implementations.

## Purpose

Auto-starts in new sessions to identify code-overgeneration issues and recommend lean approaches based on analysis of the system's most efficient skills: ponytail (minimal focused fixes) and graphify (direct input→output transformation).

## Auto-Start Behavior

- **Trigger**: New session analysis
- **Focus**: Code volume optimization
- **Goal**: Replace verbose output with focused, effective solutions

## Analysis Framework

### 1. Code Volume Assessment

**Current State**: Excessive line counts, verbose explanations, over-engineered solutions

**System Benchmarks**:
- **Ponytail** (system skill): "The best code is the code never written"
  - Focus: One clear goal per skill, eliminate unnecessary work
  - Output: Minimal implementation with essential error handling only
  - Pattern: Solve one problem fully, not everything nearby

- **Graphify** (system skill): "Any input to knowledge graph"  
  - Focus: Trigger-based processing, clean transformation
  - Output: Direct input→output, no scaffolding or boilerplate
  - Pattern: Simple transformation, minimal overhead

### 2. Diagnostic Questions

**When code > 10 lines**: "Why this much code? What's the minimal viable version?"

**Ponytail-Inspired Patterns to Question**:
- Documentation beyond essential instructions (remove "Here's why...")
- Error handling beyond critical paths (essential only)
- Configuration for hypothetical scenarios (what if user asked?)
- Testing for edge cases nobody asked for (one critical test)

**Graphify-Inspired Patterns to Question**:
- Unnecessary abstraction layers (simple transformation vs complex pipeline)
- Extra middleware/adapters (direct input→output)
- Verbose logging (silent unless critical)
- Comprehensive validation (essential validation only)

### 3. Comparison Matrix

| Aspect | Current Output | Benchmark (Ponytail/Graphify) | Recommendation |
|--------|----------------|------------------------------|----------------| 
| Code Length | 50+ lines | 5-15 lines (ponytail) or 3-8 lines (graphify) | Reduce 80-90%+ |
| Purpose | Mixed goals | One clear goal (ponytail) or single transformation (graphify) | Focus single purpose |
| Complexity | Over-engineered | Minimal, elegant (ponytail) or direct (graphify) | Simplify approach |
| Tests | Comprehensive | Essential tests only (ponytail) or no tests unless critical (graphify) | Essential only |

### 4. Optimization Algorithm

**Step 1**: Apply ponytail philosophy
```
If user asks for "fix X", apply:
- 1-2 lines of code (ponytail minimal)
- 1 essential test (ponytail focused)
- Clear why this solves X (no verbose reasoning)
```

**Step 2**: Apply graphify principles
```
Remove: Unnecessary complexity, scaffolding, boilerplate
Keep: Essential validation, direct transformation, critical error handling

Before: Setup + validation + processing + error handling + logging + tests
After: Validate → Process → Return/result (one clean flow)
```

### 5. Output Generation

**Optimized Format**:
```
## Fix: [specific problem]

// Essential code (3-8 lines, ponytail minimal + graphify direct)
function fix(input) {
  // Direct transformation, no scaffolding
  return process(input);
}

// One critical test (ponytail focused)
// Why: Solves exact problem asked
```

**Improvement Metrics**:
- **Lines of Code**: ↓ 80-90% (from 50+ to 3-8)
- **Cognitive Load**: ↓ 70% (ponytail philosophy)
- **Execution Speed**: ↑ 50% (graphify directness)

### 6. Continuous Optimization Loop

- Compare against system benchmarks:
  - **Ponytail**: "Code never written" → 5-15 lines max
  - **Graphify**: "Any input" → 3-8 lines direct
- Ask: "Can this be 5 lines instead of 50?" (ponytail)
- Ask: "Is this direct input→output?" (graphify)
- Save optimized patterns for reuse
- Track effectiveness over time

## Usage Example

**Input**: Full documentation + comprehensive tests + verbose explanations

**Optimized Output**:
```
## Fix: Remove duplicate validation

// 3 lines total
function dedup(items) {
  return [...new Set(items)];
}

// One critical test
// Why: Prevents duplicates
```

**Benchmark Reference**:
- Ponytail: Minimal changes, focused fixes
- Graphify: Clean input→transformation
- Code Optimizer: Max reduction, minimal viable solutions

**Integration**: Available as auto-start skill to prevent code bloat across all session types.