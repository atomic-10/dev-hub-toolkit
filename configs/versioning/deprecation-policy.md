---
name: deprecation-policy
description: |
  Semantic versioning and deprecation lifecycle for skills, instincts, and agents.
  Ensures smooth upgrades and clear migration paths for users.
version: 1.0.0
author: Claude Opus 4.5
---

# Configuration: Deprecation Policy

## Versioning Scheme

Follow [Semantic Versioning 2.0.0](https://semver.org/):
- **MAJOR**: Breaking changes (deprecations, API removals)
- **MINOR**: New features (backward compatible)
- **PATCH**: Bug fixes (no API changes)

## Deprecation Lifecycle

```text
v1.0.0 (current)
  └── v1.1.0 adds new feature
  └── v2.0.0 removes deprecated feature
        ↑
        └── 6+ months warning with DEPRECATED warning
        └── Migration guide in CHANGELOG.md
        └── Opt-in warnings via config
```

## Deprecation Flags

```javascript
// Example deprecation wrapper
export function deprecated(replacement, message) {
  console.warn(`[DEPRECATED] ${message}`);
  console.warn(`[MIGRATE] Use ${replacement} instead`);
  console.warn(`[REMOVE] Will be removed in v${getNextMajor()}.0.0`);
}

// Usage:
export function oldAuth() {
  deprecated('authV2', 'oldAuth is replaced by authV2');
  return authV2(...);
}
```

## Changelog Format

```markdown
## [2.0.0] - 2026-12-30

### ⚠️ Breaking Changes
- `authV1` removed - use `authV2` (migration guide: docs/migration/v1-to-v2.md)

### Added
- `lazy-load` instinct for performance
- `memory-sync` instinct for cross-agent consistency

### Deprecated
- `oldSkill` → use `newSkill` (will be removed in v3.0.0)
```

## Migration Tools

```javascript
// migration-checker.mjs
export function checkForDeprecated(currentVersion) {
  const deprecations = getDeprecations();
  const activeWarning = deprecations.find(d =>
    semver.gte(currentVersion, d.deprecatedSince) &&
    semver.lt(currentVersion, d.removedIn)
  );
  return activeWarning;
}
```

## Configuration

```json
{
  "deprecation": {
    "warnOnDeprecated": true,
    "migrationGuidePath": "docs/migration/",
    "autoSuggestReplacements": true,
    "gracePeriodMonths": 6
  }
}
```

## Communication

1. **Release notes**: Every deprecation announced in CHANGELOG
2. **In-code warnings**: `DEPRECATED` console messages
3. **Startup summary**: Show active deprecations on session start
4. **Migration guide**: Detailed docs for each major version

## Timeline Example

| Version | Date | Action |
|---------|------|--------|
| v1.5.0 | Jan 2026 | Add v2 APIs, mark v1 deprecated |
| v2.0.0 | Jul 2026 | Remove v1 APIs |
| v2.1.0 | Sep 2026 | Add v3 APIs, mark v2 deprecated |