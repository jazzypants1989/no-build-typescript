/**
 * ALTERNATIVE PATTERNS TEST
 *
 * Open in VS Code and test each pattern:
 * 1. Hover over parameters - do they show types?
 * 2. Type 'param.' inside function - does autocomplete work?
 * 3. Run `npx tsc --noEmit` - which patterns pass?
 */

/** @import * as Types from './index.js' */

// =============================================================================
// PATTERN A: @type {Types.fn} (our proposed pattern)
// =============================================================================

/** @type {Types.greet} */
export function patternA_greet(name) {
  // HOVER over 'name' - should be string
  // TYPE 'name.' - should show string methods
  return `Hello, ${name}!`;
}

// =============================================================================
// PATTERN B: Zero JSDoc (handwritten-dts current approach)
// =============================================================================

export function patternB_greet(name) {
  // HOVER over 'name' - is it any? string?
  // This should FAIL tsc with noImplicitAny
  return `Hello, ${name}!`;
}

// =============================================================================
// PATTERN C: @param duplication (make-a's current TYPES.md recommendation)
// =============================================================================

/**
 * @param {string} name
 * @returns {string}
 */
export function patternC_greet(name) {
  // HOVER over 'name' - should be string
  // This works but duplicates what's in .d.ts
  return `Hello, ${name}!`;
}

// =============================================================================
// PATTERN D: Inline typeof import (more verbose per-function)
// =============================================================================

/** @type {typeof import('./index.js').greet} */
export function patternD_greet(name) {
  // HOVER over 'name' - should be string
  // No top-level import needed, but verbose
  return `Hello, ${name}!`;
}

// =============================================================================
// PATTERN E: @satisfies (does it even work on functions?)
// =============================================================================

// @ts-ignore - Testing if @satisfies works
/** @satisfies {Types.greet} */
export function patternE_greet(name) {
  // Does @satisfies work on function declarations?
  // Probably not - it's meant for values
  return `Hello, ${name}!`;
}

// =============================================================================
// PATTERN F: Callback typedef (indirect reference)
// =============================================================================

/**
 * @typedef {Types.greet} GreetFn
 */

/** @type {GreetFn} */
export function patternF_greet(name) {
  // Same as Pattern A but with extra typedef
  // No real benefit over Pattern A
  return `Hello, ${name}!`;
}

// =============================================================================
// SUMMARY - Run: npx tsc --noEmit
// Expected results:
//   Pattern A: ✅ Pass (types from @type)
//   Pattern B: ❌ Fail (noImplicitAny)
//   Pattern C: ✅ Pass (explicit @param)
//   Pattern D: ✅ Pass (inline typeof)
//   Pattern E: ❌ Fail (@satisfies doesn't work on fn declarations)
//   Pattern F: ✅ Pass (same as A with extra step)
// =============================================================================
