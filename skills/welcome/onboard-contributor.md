---
name: onboard-contributor
description: |
  Automated contributor onboarding pipeline for new GitHub contributors.
  Analyzes first-time contributors, assigns appropriate "good first issues",
  generates personalized contribution guides, and manages CLA onboarding.
version: 1.0.0
author: Claude Opus 4.5
---

# Skill: Onboard Contributor

## Purpose

Reduce friction for new contributors by automating the onboarding experience.

## When to use

- First-time contributor opens an issue or PR
- Repository needs contributor workflow automation
- CLA process needs simplification

## Workflow

```text
onboard-contributor
  ├── detect-first-time {owner, repo, author}
  ├── calculate-issue-complexity
  ├── assign-good-first-issue
  ├── generate-personalized-guide
  └── create-cla-checklist
```

## Implementation Details

### detect-first-time

Given `(owner, repo, author)`, returns `{isFirstTime: boolean, contributorId: string}`.

Uses GitHub GraphQL API to check if author has previous contributions:
- PRs opened
- Comments on issues
- Previous issue submissions

### calculate-issue-complexity

Scores issues on 1-5 scale based on:
- `fileTypes` - number of file extensions touched
- `linesChanged` - estimated LOC modification
- `dependencies` - number of internal modules affected
- `riskLevel` - breaking change likelihood

Formula: `complexity = min(5, 1 + (fileTypes/2) + (linesChanged/100) + riskLevel)`

### assign-good-first-issue

Auto-labels issues as "good first issue" when complexity <= 2 AND:
- No assignee
- No recent activity (> 30 days)
- No linked PR

Labels applied: `good-first-issue`, `beginner-friendly`

### generate-personalized-guide

Creates contributor guide with:
- Project-specific setup instructions
- Code style preferences
- Testing requirements
- PR checklist template

Dynamically generated based on:
- Repository language (from linguist)
- CI configuration detected
- Existing contributing documentation patterns

### create-cla-checklist

For repositories requiring CLA:
- Auto-adds CLA label to new PRs
- Posts comment with CLA signature link
- Blocks merge until CLA is signed

## Example Output

### First-time contributor detected
Author: `new-dev-123` has no prior contributions to `atomic-10/youtube-growth-studio`.

### Issue analysis
Issue #42 "Add TypeScript types for channel metadata"
- Complexity: 2/5 (beginner-friendly)
- Files: 3 TypeScript files
- Lines: ~150
- Risk: Low

### Auto-labeling
Applied labels: `good-first-issue`, `beginner-friendly`

### Personal guide generated
Created `CONTRIBUTING.md` snippet with:
- `pnpm install` for dependency setup
- `npm run test` before PR submission
- ESLint + Prettier auto-format

## Configuration

Environment variables:
```bash
GITHUB_TOKEN   # Required for API access
CLA_REQUIRED   # Set to "true" for CLA enforcement
```

## Integration

Add to `.claude/CLAUDE.md`:

```markdown
## Contribution Onboarding

New contributors are automatically guided through:
1. Issue complexity assessment
2. Personalized setup guide
3. CLA verification (if required)
```

## Testing

Run against test repository: `npm run test:onboard`

Validates:
- First-time detection accuracy
- Complexity scoring correctness  
- Label application timing
- Guide generation completeness