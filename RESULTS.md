# No-Build TypeScript DX Experiment Results

## Executive Summary

**Choose your approach based on your priorities:**

| Priority | Recommended Approach |
|----------|---------------------|
| Minimal maintenance, single source of truth | `jsdoc-emit-dts` |
| Clean source files, full control | `handwritten-dts` (two-file architecture) |
| Zero build, control your consumers | `pure-jsdoc` |

---

## KEY FINDING: Documentation Source Priority

**When both `.js` (with JSDoc) and `.d.ts` exist, VS Code shows documentation from the `.d.ts` file.**

This means:
- If your `.d.ts` has `@example`, consumers see it
- If your `.d.ts` does NOT have `@example`, consumers don't see it (even if `.js` has it)
- The `tsc --emitDeclarationOnly` approach works because it copies JSDoc to `.d.ts`

### Verified Behaviors

| Behavior | Verified? | Notes |
|----------|-----------|-------|
| `.d.ts` documentation wins over `.js` | ✅ Yes | Tested with conflicting @example |
| `tsc` preserves @example in generated `.d.ts` | ✅ Yes | Full JSDoc copied |
| Pure JSDoc works with `allowJs: true` | ✅ Yes | Type errors caught correctly |
| `@import { X } from './types.js'` resolves to `.d.ts` | ✅ Yes | Works even without `.js` file |
| TypeScript catches signature mismatches | ✅ Yes | Via `tsc --noEmit` with `checkJs` |

---

## The Three Viable Approaches

### 1. `jsdoc-emit-dts` — Single Source of Truth

```
.js (full JSDoc) → tsc --emitDeclarationOnly → .d.ts (generated)
```

**Pros:**
- Write documentation once
- No drift possible (generated from source)
- @example survives to consumers
- Declaration maps enable go-to-source

**Cons:**
- Requires build step (minimal: just `tsc`)
- JSDoc in source files can be verbose
- Some complex types awkward in JSDoc syntax

**Best for:** Library authors who want minimal maintenance

---

### 2. `handwritten-dts` — Two-File Architecture

```
.js (minimal JSDoc) + .d.ts (full documentation, manually maintained)
```

**Pros:**
- Clean, readable source files
- Full control over consumer-facing types
- TypeScript syntax cleaner than JSDoc for complex types
- No build step

**Cons:**
- Must maintain two files
- Risk of drift (mitigate with drift detection + tsc)
- Duplication of function signatures

**Best for:** Framework authors who live in the code daily

---

### 3. `pure-jsdoc` — True No-Build

```
.js (full JSDoc) — no .d.ts files at all
```

**Pros:**
- Zero build step
- Zero duplication
- Single source of truth

**Cons:**
- Consumers MUST have `allowJs: true` in tsconfig
- Most public npm consumers don't have this
- Not viable for public libraries

**Best for:** Internal libraries where you control consumers

---

## Approach Comparison Matrix

| Feature | pure-jsdoc | jsdoc-emit-dts | handwritten-dts |
|---------|------------|----------------|-----------------|
| Build step required | No | Yes (minimal) | No |
| Consumer needs `allowJs` | Yes | No | No |
| Single source of truth | Yes | Yes | No |
| Drift possible | No | No | Yes |
| Clean source files | No (verbose JSDoc) | No (verbose JSDoc) | Yes |
| @example visible | Yes | Yes | Only if in .d.ts |
| Complex types | Awkward in JSDoc | Awkward in JSDoc | Clean TS syntax |
| Go-to-definition target | .js | .js (with declMap) | .d.ts |

---

## The Two-File Architecture (Detailed)

If you choose `handwritten-dts`, here's the pattern:

### File Structure
```
src/
├── index.js        # Minimal JSDoc (just @param {Type})
├── index.d.ts      # Full documentation (@example, descriptions)
└── types.d.ts      # Shared interfaces (no .js pair needed)
```

### What Goes Where

| Content | Location |
|---------|----------|
| Type definitions (interfaces, types) | `.d.ts` only |
| Function signatures | Both (must match!) |
| @param descriptions | `.d.ts` only |
| @example blocks | `.d.ts` only |
| @param {Type} (just the type) | `.js` for autocomplete |
| Implementation | `.js` only |

### Drift Prevention

You need TWO checks:
1. **Structural drift** — Custom script checking export names match
2. **Semantic drift** — `tsc --noEmit` checking signatures match

Together they provide complete coverage.

---

## Package.json Configuration

### With `.d.ts` files (recommended)
```json
{
  "type": "module",
  "exports": {
    ".": {
      "types": "./src/index.d.ts",
      "import": "./src/index.js"
    }
  }
}
```

### Without `.d.ts` (pure-jsdoc)
```json
{
  "type": "module",
  "exports": {
    ".": "./src/index.js"
  }
}
```
Note: Consumers need `allowJs: true` to get types.

---

## Things To Double-Check

These behaviors are assumed but should be verified in real-world usage:

### Go-to-Definition Behavior
- [ ] With `declarationMap: true`, does Cmd+Click go to `.js` source?
- [ ] Without declaration map, does it go to `.d.ts`?
- [ ] Does this work the same with npm link vs npm install?

### npm pack vs npm link
- [ ] Are there any DX differences between symlinked and installed packages?
- [ ] Does VS Code cache types differently?
- [ ] Any edge cases with nested node_modules?

### Complex Generics
- [ ] Do complex generic constraints work in JSDoc? (e.g., `@template {keyof T} K`)
- [ ] Are there types that ONLY work in `.d.ts` syntax?
- [ ] Does inference work the same across all approaches?

### Editor Behavior
- [ ] Does WebStorm/IntelliJ behave the same as VS Code?
- [ ] Any differences with Neovim + LSP?
- [ ] Does Cursor (VS Code fork) have any quirks?

### Consumer Scenarios
- [ ] What happens when consumer has `moduleResolution: "bundler"`?
- [ ] Does `moduleResolution: "node16"` vs `"nodenext"` matter?
- [ ] Any issues with monorepo setups (workspaces)?

---

## NEW FINDING: Type Inheritance Pattern (type-inherit)

**The cleanest approach for handwritten `.d.ts` with internal type checking.**

### The Pattern

```javascript
// index.js
/** @import * as Types from './index.js' */

/** @type {Types.greet} */
export function greet(name) {
  // 'name' is correctly typed as string
  // Autocomplete works inside the function
  return `Hello, ${name}!`;
}

/** @type {Types.processConfig} */
export function processConfig(config) {
  // 'config' is correctly typed as Config
  // config.port, config.host, config.debug all work
  return { ok: true, value: config };
}

/** @type {Types.transform} */
export function transform(items, mapper) {
  // Generics work! items: T[], mapper: (item: T, index: number) => U
  return items.map(mapper);
}
```

### Benefits

| Benefit | Explanation |
|---------|-------------|
| One line per function | Just `@type {Types.fn}` instead of multiple `@param` |
| Zero duplication | Types come from `.d.ts`, no copy-paste |
| Auto-sync | Change `.d.ts` and `.js` gets new types automatically |
| Internal autocomplete | Parameters typed inside function body |
| Drift detection | `tsc --noEmit` catches signature mismatches |
| Generics work | `T`, `U` inferred correctly |

### Verified Behaviors

| Behavior | Status |
|----------|--------|
| Parameters typed inside function | ✅ Works |
| Complex types (Config, Result<T>) | ✅ Works |
| Generic functions | ✅ Works |
| Async functions | ✅ Works |
| Optional parameters with defaults | ✅ Works |
| Consumer sees `.d.ts` documentation | ✅ Works |
| `tsc --noEmit` catches mismatches | ✅ Works |

### Comparison

| Aspect | Zero JSDoc | `@param` duplication | `@type {Types.fn}` |
|--------|------------|---------------------|-------------------|
| Lines per function | 0 | 3-6+ | 1 |
| Internal autocomplete | ❌ No | ✅ Yes | ✅ Yes |
| Drift possible | ✅ (caught by tsc) | ✅ (drift + tsc) | ✅ (caught by tsc) |
| Maintenance burden | Low | High | Low |

### When to Use

Use `@type {Types.fn}` when:
- You're already using handwritten `.d.ts` files
- You want internal autocomplete while editing `.js`
- You don't want to duplicate `@param` types
- You have complex or generic function signatures

---

## Quick Decision Tree

```
Do you control your consumers' tsconfig?
├── Yes → Do they have allowJs: true?
│   ├── Yes → Use pure-jsdoc (simplest)
│   └── No → Can you require it?
│       ├── Yes → Use pure-jsdoc
│       └── No → Continue below
└── No (public npm package) → Continue below

Do you mind verbose JSDoc in source files?
├── No → Use jsdoc-emit-dts (single source of truth)
└── Yes → Use handwritten-dts (two-file architecture)
    └── MUST have drift detection in CI
```

---

## Files in This Experiment

```
nobuild-ts-experiments/
├── libs/
│   ├── pure-jsdoc/           # Approach 1: No .d.ts
│   ├── jsdoc-emit-dts/       # Approach 2: Generate .d.ts
│   ├── handwritten-dts/      # Approach 3: Manual .d.ts (zero JSDoc in .js)
│   ├── type-inherit/         # Approach 4: @type {Types.fn} pattern (RECOMMENDED)
│   ├── hybrid-import-type/   # Variation: @import pattern
│   └── exports-types-condition/  # Variation: Modern exports with @param
├── consumer/                 # Test consumer project
│   └── src/
│       ├── test-example-source.ts  # KEY: Tests doc source priority
│       ├── test-type-inherit.ts    # Tests the new pattern
│       └── test-*.ts               # Per-approach tests
└── RESULTS.md               # This file
```

---

## References

- TypeScript JSDoc Reference: https://www.typescriptlang.org/docs/handbook/jsdoc-supported-types.html
- TypeScript `@import` (5.5+): https://devblogs.microsoft.com/typescript/announcing-typescript-5-5/#the-jsdoc-import-tag
- Package.json exports: https://nodejs.org/api/packages.html#exports
