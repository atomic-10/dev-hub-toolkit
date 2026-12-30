## Summary

<!-- Choose the minimal view that clearly expresses the point: diff, call tree, component tree, or mermaid -->

### What Changed

<!-- Example formats (pick one or combine):

**Diff sketch:**
```diff
 skills/quality-review/quality-review.md
-  patterns: 50
+  patterns: 100+
```

**Call tree:**
```text
reviewCode
  preGenerationScan
  duringGenerationScan
  postGenerationScan
+ runtimeValidation
```

**Component tree:**
```text
<QualityReviewPipeline>
  <Stage1_PreGen>
  <Stage2_DuringGen>
  <Stage3_PostGen>
+ <Stage4_Runtime>
``` -->

## Evidence

<!-- Provide concrete proof the change works -->

- **Before:** <screenshot / failing test / benchmark output>
- **After:** <screenshot / passing test / benchmark output>

## Merge Danger

**Door:** <!-- one-way or two-way -->

**Blast Radius:** <!-- one-word: layout-shift, consumer-breakage, mobile-responsive, config-drift, etc. -->

## Checklist

- [ ] Tests pass (`npm test`)
- [ ] Benchmarks pass (`npm run bench`)
- [ ] Linting passes (`npm run lint`)
- [ ] Compatibility validated (`npm run validate`)
- [ ] Security audit skill loaded
- [ ] Documentation updated (if applicable)
- [ ] Conventional commit messages used
- [ ] No breaking changes (or documented in release notes)

## Related

Closes #<!-- issue number -->