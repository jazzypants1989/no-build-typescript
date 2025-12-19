/**
 * Test file for: hybrid-import-type
 * Approach: Complex types in .d.ts, imported via @import in JSDoc
 *
 * KEY QUESTIONS:
 * - Do @example blocks from .js appear for consumers?
 * - Or do the .d.ts re-exports override them?
 *
 * TEST INSTRUCTIONS:
 * 1. Check if @example appears (from .js or .d.ts?)
 * 2. Cmd+Click to test go-to-definition
 * 3. Check if TypeScript 5.5+ @import syntax works correctly
 */

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from '@nobuild-exp/hybrid-import-type';

// TYPE IMPORT TEST: Re-exported from index.d.ts
import type { Config, Result, Callback, EventMap } from '@nobuild-exp/hybrid-import-type';

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: Where does @example come from - .js or .d.ts?
// GO-TO-DEF: Where does it jump - .js or .d.ts?
const message = greet('World');
console.log(message);

// HOVER TEST: Generic type resolution
interface User {
  id: number;
  name: string;
}
const result = await fetchData<User[]>('https://api.example.com/users');
if (result.ok) {
  console.log(result.value);
}

// HOVER TEST: Callback type imported via @import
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

// TYPE TEST: Config type from types.d.ts
const config: Config = {
  name: 'my-app',
  options: { retries: 3 },
};
configure(config);

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: Class documentation
interface Item {
  id: number;
  name: string;
}

const store = new DataStore<Item>([{ id: 1, name: 'Alice' }]);
store.add({ id: 2, name: 'Bob' });
const found = store.find((item) => item.id === 1);

// TYPE TEST: EventMap from types.d.ts via @import chain
store.on('data', (event) => {
  console.log('Data:', event.payload);
});

store.on('error', (event) => {
  console.error(`Error ${event.code}: ${event.message}`);
});

console.log('hybrid-import-type test complete');
