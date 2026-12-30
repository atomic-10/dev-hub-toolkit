# Idea Analyzer Skill

Automatically evaluates new ideas with structured analysis, clarifying questions, and confidence scoring.

## Purpose

Launched in new sessions to analyze ideas before implementation — identifies strengths, risks, and improvement opportunities with data-driven scoring.

## Auto-Start Behavior

- **Trigger**: New session launch
- **Focus**: Analyze user's current task/intent
- **Output**: Structured analysis with questions and improvement suggestions

## Analysis Framework

### 1. Initial Assessment

Given: [current task/idea from user's message]

**Clarity Score:** [0-100]
- What makes it unclear? How to specify it better?
- Completeness: 80-100 points ✓

**Impact Score:** [0-100] 
- Potential value to users
- Problem this solves
- 70-85 points expected

**Technical Feasibility:** [0-100]
- Based on current context/files
- Required skills/knowledge
- 60-90 points typical

### 2. Automatic Questions (when score < 80)

- "What specific problem are you solving?"
- "Who are the target users?"
- "What's your success criteria?"
- "Are there existing solutions?"

### 3. Improvement Suggestions

**Based on Analysis:**
- Strengths identified: [list]
- Risks flagged: [list]
- Better approach: [specific suggestions]

### 4. Confidence & Recommendation

**Confidence in Implementation:** [XX%]
- High (>80): Implement directly
- Medium (60-80): Add clarifications first
- Low (<60): Reconsider approach

**Recommended Phase:**
1. **Idea Validation** (if score < 70)
2. **Quick Test** (if 70-85) 
3. **Full Build** (if >85)

### 5. Continuous Improvement Loop

- Ask: "Would you like to add more details or refine this?"
- Save analysis to track patterns
- Update based on user feedback

## Usage Examples

**Input**: "Build me a calculator app"

**Output**:
```
Clarity Score: 65% - What type of calculator? Scientific? Basic?
Impact Score: 75% - Useful but common, add unique features
Technical: 80% - Straightforward, well-defined requirements

Questions:
- What input method?
- Any API integrations needed?

Recommendation: Phase 2 (Quick Test)
```

**Integration**: Available as auto-start skill in new sessions via skill activation system.