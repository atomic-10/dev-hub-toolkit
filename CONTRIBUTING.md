# Contributing to Dev Hub Toolkit

## Development Setup

```bash
git clone https://github.com/atomic-10/dev-hub-toolkit.git
cd dev-hub-toolkit
npm install
npm test
```

## Architecture Overview

```text
dev-hub-toolkit/
├── skills/           # Reusable functionality modules
│   ├── welcome/      # Contributor onboarding pipeline
│   ├── security-audit/
│   └── error-helpers/
├── instincts/        # Performance-focused optimizations
│   ├── memory-sync/
│   └── lazy-load/
├── agents/           # Cross-agent compatibility
│   └── cross-compat/
├── commands/         # User-facing CLI commands
├── configs/          # Versioning, compatibility matrices
├── tools/            # Development utilities
└── docs/             # Documentation and guides
```

## Adding a New Skill

1. Create directory under `skills/`
2. Add documentation with the YAML frontmatter template
3. Implement the skill following the documented pattern
4. Add tests

```bash
mkdir skills/my-new-skill
touch skills/my-new-skill/README.md
# Fill in YAML frontmatter, then implement
```

## Testing

```bash
# Run all tests
npm test

# Run specific skill tests
npm run test:skill -- --name=my-skill

# Run benchmarks
npm run bench
```

## CI/CD

GitHub Actions runs on:
- `push` to main
- `pull_request` events

Checks include:
- Code linting
- Test suite
- Benchmark regression detection
- Compatibility matrix validation

## Code Style

- Use TypeScript for new files
- Follow existing patterns in the codebase
- Document edge cases
- Add tests for new functionality

## Questions?

Open an issue with the `help wanted` label, or contact the maintainers.