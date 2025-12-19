/*
 * CONSUMER TEST: Verify types flow correctly to callers
 *
 * This file tests that the createSchemaAs pattern gives consumers
 * the correct inferred types, not just Schema<unknown>.
 */

import { string, number, tuple, union, intersection } from './schema-experiment.js';

// ============================================================================
// Test 1: Simple validators (should work with both patterns)
// ============================================================================

const strSchema = string();
const numSchema = number();

// These should be correctly typed
const strResult = strSchema.parse('hello');
const numResult = numSchema.parse(42);

// Type assertions - if these compile, the types are correct
/** @type {string} */ const _str = strResult;
/** @type {number} */ const _num = numResult;

// ============================================================================
// Test 2: Tuple - THE CRITICAL TEST
// ============================================================================

const tupleSchema = tuple(strSchema, numSchema);
const tupleResult = tupleSchema.parse(['hello', 42]);

// If createSchemaAs works correctly, tupleResult should be [string, number]
// NOT unknown[] or any[]

/** @type {string} */ const first = tupleResult[0];
/** @type {number} */ const second = tupleResult[1];

// This SHOULD error if uncommented (proves types are precise, not any):
// /** @type {boolean} */ const wrong = tupleResult[0];

// ============================================================================
// Test 3: Union
// ============================================================================

const unionSchema = union(strSchema, numSchema);
const unionResult = unionSchema.parse('test');

// Should be string | number
/** @type {string | number} */ const _union = unionResult;

// ============================================================================
// Test 4: Intersection
// ============================================================================

/**
 * @typedef {{ a: string }} TypeA
 * @typedef {{ b: number }} TypeB
 */

/** @type {import('./schema-experiment.js').Schema<TypeA>} */
const schemaA = /** @type {any} */ ({ parse: () => ({ a: 'hello' }) });

/** @type {import('./schema-experiment.js').Schema<TypeB>} */
const schemaB = /** @type {any} */ ({ parse: () => ({ b: 42 }) });

const interSchema = intersection(schemaA, schemaB);
const interResult = interSchema.parse({});

// Should be { a: string } & { b: number }
/** @type {string} */ const _a = interResult.a;
/** @type {number} */ const _b = interResult.b;

// ============================================================================
// Test 5: Nested Combinators
// ============================================================================

// tuple of tuples - tests deep type inference
const nestedTuple = tuple(
  tuple(strSchema, numSchema),
  strSchema,
);
const nestedResult = nestedTuple.parse([['hello', 42], 'world']);

/** @type {string} */ const nestedFirst = nestedResult[0][0];
/** @type {number} */ const nestedSecond = nestedResult[0][1];
/** @type {string} */ const nestedThird = nestedResult[1];

// ============================================================================
// Export to prevent unused variable warnings
// ============================================================================

export const tests = {
  simple: { str: _str, num: _num },
  tuple: { first, second },
  union: _union,
  intersection: { a: _a, b: _b },
  nested: { first: nestedFirst, second: nestedSecond, third: nestedThird },
};

console.log('All type tests passed!');
