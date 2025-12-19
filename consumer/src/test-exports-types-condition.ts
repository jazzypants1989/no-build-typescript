/**
 * Test file for: exports-types-condition
 * Approach: Modern exports field with types condition first
 *
 * KEY QUESTION: Does this work correctly with different moduleResolution settings?
 *
 * TEST INSTRUCTIONS:
 * 1. Test with moduleResolution: "NodeNext" (current config)
 * 2. Try changing to "node16" or "bundler" and re-test
 * 3. Check if types condition is properly prioritized
 */

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from '@nobuild-exp/exports-types-condition';

// TYPE IMPORT TEST: Should work with exports.types condition
import type { Config, Result, Callback, EventMap } from '@nobuild-exp/exports-types-condition';

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: @example from .d.ts
// GO-TO-DEF: Should go to .d.ts via exports.types condition
const message = greet('World');
console.log(message);

// TYPE TEST: Generic type resolution
interface User {
  id: number;
  name: string;
}
const result = await fetchData<User[]>('https://api.example.com/users');
if (result.ok) {
  console.log(result.value);
}

// TYPE TEST: Callback type
withCallback(
  () => ({ id: 1, name: 'Test' }),
  (err, result) => {
    if (err) console.error(err);
    else console.log(result);
  }
);

// HOVER TEST: Transform function
const doubled = transform([1, 2, 3], (n) => n * 2);
console.log(doubled);

// TYPE TEST: Config interface
const config: Config = {
  name: 'my-app',
  options: { retries: 3 },
};
configure(config);

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: DataStore class
interface Item {
  id: number;
  name: string;
}

const store = new DataStore<Item>([{ id: 1, name: 'Alice' }]);
store.add({ id: 2, name: 'Bob' });
const found = store.find((item) => item.id === 1);

// TYPE TEST: EventMap interface
store.on('data', (event) => {
  console.log('Data:', event.payload);
});

store.on('error', (event) => {
  console.error(`Error ${event.code}: ${event.message}`);
});

console.log('exports-types-condition test complete');
