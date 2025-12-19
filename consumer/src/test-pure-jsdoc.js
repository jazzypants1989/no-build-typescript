// @ts-check
/**
 * Test file for: pure-jsdoc
 * Approach: All types via JSDoc annotations in .js files, no .d.ts
 *
 * NOTE: This library DOES work for TypeScript consumers!
 * The only requirement is `allowJs: true` in the consumer's tsconfig.
 * See test-pure-jsdoc-from-ts.ts for verification.
 *
 * TEST INSTRUCTIONS:
 * 1. Hover over each import/function/class name to check documentation
 * 2. Check if @example blocks appear in hover
 * 3. Cmd+Click to test go-to-definition
 * 4. Type to test autocomplete suggestions
 */

// ============================================================================
// IMPORTS - Check if types are recognized
// ============================================================================

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from '@nobuild-exp/pure-jsdoc';

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: Hover over 'greet' - does @example show?
// GO-TO-DEF: Cmd+Click on 'greet' - where does it go?
const message = greet('World');
console.log(message);

// HOVER TEST: Hover over 'fetchData' - check generic docs
// TYPE TEST: Is the return type properly inferred?
/**
 * @typedef {{ id: number; name: string }} User
 */

const result = await fetchData('https://api.example.com/users');
if (result.ok) {
  // TYPE TEST: Is result.value properly typed?
  console.log(result.value);
} else {
  console.error(result.error);
}

// HOVER TEST: Hover over 'withCallback' - check callback type docs
withCallback(
  () => ({ id: 1, name: 'Test' }),
  (err, result) => {
    // TYPE TEST: Are err and result properly typed?
    if (err) {
      console.error('Error:', err);
    } else {
      console.log('Result:', result);
    }
  }
);

// HOVER TEST: Hover over 'transform' - check dual generic docs
const numbers = [1, 2, 3];
const doubled = transform(numbers, (n) => n * 2);
// TYPE TEST: Is doubled properly typed as number[]?
console.log(doubled);

// HOVER TEST: Hover over 'configure'
// AUTOCOMPLETE TEST: Type 'configure({' and check suggestions
configure({
  name: 'my-app',
  options: {
    retries: 3,
    timeout: 5000,
    onError: (err) => console.error('Error:', err),
  },
});

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: Hover over 'DataStore' - does class @example show?
// GO-TO-DEF: Cmd+Click on 'DataStore' - where does it go?
/**
 * @typedef {{ id: number; name: string }} Item
 */

/** @type {DataStore<Item>} */
const store = new DataStore([{ id: 1, name: 'Alice' }]);

// HOVER TEST: Hover over 'add' method
store.add({ id: 2, name: 'Bob' });

// HOVER TEST: Hover over 'find' method
// TYPE TEST: Is found properly typed as Item | undefined?
const found = store.find((item) => item.id === 1);
console.log(found);

// HOVER TEST: Hover over 'on' method - check event typing
// TYPE TEST: Is event.payload properly typed for 'data' event?
store.on('data', (event) => {
  console.log('Data event:', event.payload);
});

// TYPE TEST: Is the handler for 'error' properly typed?
store.on('error', (event) => {
  console.error(`Error ${event.code}: ${event.message}`);
});

// TYPE TEST: Is the handler for 'done' properly typed (void)?
store.on('done', () => {
  console.log('Done!');
});

// AUTOCOMPLETE TEST: Type 'store.' and check method suggestions
// store.

console.log('pure-jsdoc test complete');
