# Security Audit Skill

Automated security review for agent plugins and integrations.

## Purpose

Detect and flag common security vulnerabilities in Claude Code plugin code before deployment.

## Trigger

Invoked via: `/security-audit <path>` or automatically on PR submit

## Features

- **Secret Detection** → scan for API keys, tokens, credentials in code
- **Injection Analysis** → detect SQL, command, XSS injection patterns  
- **Permission Review** → verify minimal required permissions
- **Dependency Scanning** → check for vulnerable npm packages

## Patterns Detected

| Pattern | Severity | Example |
|---------|----------|---------|
| Hardcoded secrets | Critical | `apiKey: "abc123"` |
| Command injection | High | `exec(\`rm -rf ${userInput}\`)` |
| eval() usage | Medium | `eval(code)` |
| Unsafe regex | Low | `/.*/.exec(input)` |

## Usage

```bash
claude /security-audit ./src/
```

Output: JSON report with findings, severity levels, and remediation steps.

## Integration

Hooks into pre-commit and CI pipeline automatically. Can be customized via `.security-audit.json`.