# Error Helpers Instinct

Structured error handling patterns for agent plugins.

## Purpose

Provide consistent, user-friendly error messages with automatic error recovery suggestions.

## Patterns

### Try-Catch Wrapper

```typescript
export async function withErrorHandling<T>(
  fn: () => Promise<T>,
  context: string
): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    return ErrorHelpers.report(error, context);
  }
}
```

### Safe Defaults

```typescript
export function safeParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}
```

## Error Categories

| Category | Code | Recovery |
|----------|------|----------|
| NetworkError | E001 | Check connection, retry |
| PermissionDenied | E002 | Review permissions |
| Timeout | E003 | Increase timeout |
| ValidationError | E004 | Fix input |

## Integration

Wraps tool responses with context-aware messages. Generates recovery suggestions based on error type and available fixes.