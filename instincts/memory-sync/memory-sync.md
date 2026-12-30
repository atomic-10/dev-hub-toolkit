---
name: memory-sync
description: |
  Memory consistency patterns across Claude Code, Codex, Opencode, Cursor.
  Ensures persistent context and skill state survive between sessions
  and work across different agent implementations.
version: 1.0.0
author: Claude Opus 4.5
---

# Instinct: Memory Sync

## Problem

Different agent implementations have inconsistent memory persistence:
- Claude Code: Persistent session memory
- Codex: Session-only memory
- Opencode: Project-level memory
- Cursor: Limited memory scope

## Solution

A standardized memory interface that adapts to each agent's capabilities.

## Pattern

```text
syncMemory {key, value, scope}
  ├── normalizeScope(SCOPER) -> storageMethod
  ├── serializeValue -> compatibleFormat
  └── store -> agentSpecificAdapter
```

## Implementation

```javascript
// memory-sync.js
export function createMemorySync(agentType) {
  const adapters = {
    'claude-code': {
      get: (key) => process.env[`CLAUDE_MEM_${key}`],
      set: (key, val) => process.env[`CLAUDE_MEM_${key}`] = JSON.stringify(val)
    },
    'codex': {
      get: async (key) => await getSessionVar(key),
      set: async (key, val) => await setSessionVar(key, JSON.stringify(val))
    },
    'opencode': {
      get: (key) => globalThis.opencode?.getMemory?.(key),
      set: (key, val) => globalThis.opencode?.setMemory?.(key, val)
    }
  };

  return adapters[agentType] || adapters['claude-code'];
}
```

## Usage

```text
onSessionStart
  memorySync = createMemorySync(detectAgent())

memorySync.set('lastProject', currentProject)
memorySync.set('skillVersions', {auth: '1.2.0', parser: '2.1.0'})
```

## Compatibility Matrix

| Agent | Session Persistence | Cross-Session | Notes |
|-------|---------------------|---------------|-------|
| Claude Code | ✓ | ✓ | Uses ~/.claude/sessions/ |
| Codex | ✓ | ✗ | Session-scoped only |
| Opencode | ✓ | ✓ | Project-level storage |
| Cursor | ✓ | ✗ | Workspace-scoped |

## Edge Cases

1. **First session**: All values are undefined, return defaults
2. **Corrupted memory**: Catch JSON parse errors, wipe and notify
3. **Schema changes**: Version-prefix keys: `v2:lastProject`
4. **Large values**: Split into chunks with `key_0, key_1, key_2` pattern