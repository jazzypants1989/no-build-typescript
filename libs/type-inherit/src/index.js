/**
 * TYPE-INHERIT EXPERIMENT
 *
 * This file tests different approaches to getting internal autocomplete
 * when using the handwritten .d.ts pattern.
 *
 * OPEN THIS FILE IN VS CODE AND:
 * 1. Hover over function parameters - do they have types?
 * 2. Inside functions, do you get autocomplete on parameters?
 * 3. Does TypeScript catch type errors in the implementation?
 */

// Pattern A: Import types as namespace
/** @import * as Types from './index.js' */

// =============================================================================
// APPROACH 1: @type {Types.functionName} pattern (CLEANEST?)
// =============================================================================

/** @type {Types.greet} */
export function greet(name) {
  // HOVER: Does 'name' show as string?
  // TRY: Type 'name.' - do you get string methods?
  return `Hello, ${name}!`
}

/** @type {Types.processConfig} */
export function processConfig(config) {
  // HOVER: Does 'config' show as Config?
  // TRY: Type 'config.' - do you get port, host, debug?
  if (!config.port) {
    return { ok: false, error: "Port required" }
  }
  // INTERNAL ERROR TEST: Uncomment next line - does TypeScript catch it?
  // return { ok: true, value: 'wrong type' };
  return { ok: true, value: config }
}

// =============================================================================
// APPROACH 2: @type with generics - does inference work?
// =============================================================================

/** @type {Types.transform} */
export function transform(items, mapper) {
  // HOVER: Does 'items' show as T[]?
  // HOVER: Does 'mapper' show as (item: T, index: number) => U?
  // This tests whether generic type inheritance works
  return items.map(mapper)
}

// =============================================================================
// APPROACH 3: Async functions with complex signatures
// =============================================================================

/** @type {Types.findPort} */
export async function findPort(startPort = 3000, maxPort = 65535) {
  // HOVER: Do the defaults show correct types?
  // TRY: Change default to 'string' - does TypeScript error?
  for (let port = startPort; port <= maxPort; port++) {
    // Simulated check
    if (port === startPort) {
      return port
    }
  }
  return null
}

// =============================================================================
// COMPARISON: Zero JSDoc (what handwritten-dts currently does)
// =============================================================================

// These are NOT exported, so consumers don't see them, but you CAN compare
// the internal DX by hovering and trying autocomplete

// Zero JSDoc version - for comparison
function greetNoJSDoc(name) {
  // HOVER: Does 'name' show as any? Or string (from matching .d.ts)?
  return `Hello, ${name}!`
}

// Comment this function out in .d.ts to see what happens
function orphanFunction(x) {
  // HOVER: This function has no .d.ts counterpart
  // Does TypeScript infer 'any' or error?
  return x
}
