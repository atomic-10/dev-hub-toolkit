---
name: agent-bridge
description: |
  Cross-agent compatibility layer that allows skills to work across
  Claude Code, Codex, Opencode, Cursor without modification.
  Provides unified API for file operations, tool access, and agent features.
version: 1.0.0
author: Claude Opus 4.5
---

# Agent: Cross-Compat Bridge

## Problem

Skills written for one agent break on others because:
- Different tool names (`read` vs `read_file` vs `editor.read`)
- Different parameter schemas
- Different permission models
- Different environment variable patterns

## Solution

A runtime adapter that detects the agent and provides a unified interface.

## Unified API

```javascript
// agent-bridge.js - Universal interface
export const AgentBridge = {
  // File operations
  readFile: (path, options) => detectAndCall('readFile', path, options),
  writeFile: (path, content, options) => detectAndCall('writeFile', path, content, options),

  // Git operations
  git: {
    status: () => detectAndCallGit('status'),
    log: (opts) => detectAndCallGit('log', opts),
    commit: (msg) => detectAndCallGit('commit', msg)
  },

  // Environment
  getEnv: (key) => process.env[key],
  setEnv: (key, val) => process.env[key] = val,

  // Detection
  getType: () => detectAgent(),
  getFeatures: () => getCompatibleFeatures()
};
```

## Agent Adapters

### Claude Code Adapter

```javascript
case 'claude-code':
  return {
    readFile: (path) => JSON.parse(await Claude.read(path)),
    writeFile: (path, content) => await Claude.write(path, content),
    git: {
      exec: (cmd) => require('child_process').execSync(`git ${cmd}`, 'utf8')
    }
  };
```

### Codex Adapter

```javascript
case 'codex':
  return {
    readFile: (path) => JSON.parse(await Codex.tools.read(path)),
    writeFile: (path, content) => await Codex.tools.write({path, content}),
    git: {
      exec: (cmd) => require('child_process').execSync(`git ${cmd}`, 'utf8')
    }
  };
```

### Opencode Adapter

```javascript
case 'opencode':
  return {
    readFile: (path) => globalThis.opencode?.readFile?.(path),
    writeFile: (path, content) => globalThis.opencode?.writeFile?.(path, content),
    git: {
      status: () => globalThis.opencode?.git?.status?.()
    }
  };
```

## Feature Detection

```javascript
function detectAgent() {
  if (process.env.CLAUDE_CODE) return 'claude-code';
  if (process.env.OPENAI_API_KEY && getCodexTools()) return 'codex';
  if (globalThis.opencode) return 'opencode';
  if (globalThis.cursor) return 'cursor';
  return 'unknown';
}

function getCompatibleFeatures() {
  const agent = detectAgent();
  return COMPATIBILITY_MATRIX.agents[agent]?.features || {};
}
```

## Usage Pattern

```javascript
// In any skill
import { AgentBridge } from '../agents/cross-compat/agent-bridge.js';

export async function runAudit(channelId) {
  const bridge = AgentBridge;
  const agentType = bridge.getType();

  // Same code works everywhere
  const config = await bridge.readFile('config.json');
  const status = await bridge.git.status();

  const results = await runAnalysis(config, status);

  // Platform-appropriate output
  if (agentType === 'claude-code') {
    await bridge.writeFile(`reports/${channelId}.md`, results.md);
  } else {
    console.log(results.md);
  }
}
```

## Error Handling

```javascript
export function withAgentFallback(fn, fallback) {
  try {
    return fn();
  } catch (e) {
    if (e.code === 'AGENT_NOT_SUPPORTED') {
      return fallback();
    }
    throw e;
  }
}

// Usage:
const result = withAgentFallback(
  () => bridge.readFile('data.json'),
  () => loadFromEnv('DATA_JSON_FALLBACK')
);
```

## Testing

```javascript
// test/cross-compat.test.js
describe('Agent Bridge', () => {
  test.each(['claude-code', 'codex', 'opencode'])('%s compatibility', (agent) => {
    mockAgent(agent);
    const bridge = createAgentBridge();
    expect(bridge.getType()).toBe(agent);
  });
});
```

## Best Practices

1. **Check features before use**: `if (bridge.getFeatures()['mcp']) { ... }`
2. **Graceful degradation**: Provide fallback for unsupported features
3. **Abstract early**: Write against the bridge, not direct agent APIs
4. **Test on all targets**: CI must run against each supported agent