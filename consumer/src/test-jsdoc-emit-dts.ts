/**
 * Test file for: jsdoc-emit-dts
 * Approach: JSDoc in .js files + tsc --emitDeclarationOnly to generate .d.ts
 *
 * KEY QUESTION: Do @example blocks survive the .d.ts generation?
 *
 * TEST INSTRUCTIONS:
 * 1. Compare hover docs to pure-jsdoc - are they identical?
 * 2. Check if @example blocks from JSDoc appear in generated .d.ts hover
 * 3. Cmd+Click to test go-to-definition (goes to .d.ts or .js?)
 */

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from '@nobuild-exp/jsdoc-emit-dts';

// TYPE IMPORT TEST: Does this work with generated .d.ts?
import type { Config, Result, Callback, EventMap } from '@nobuild-exp/jsdoc-emit-dts';

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: Does @example from JSDoc appear? Compare to pure-jsdoc
// GO-TO-DEF: Does it go to .d.ts or .js?
const message = greet('World');
console.log(message);

// HOVER TEST: Check if generic docs survived generation
interface User {
  id: number;
  name: string;
}
const result = await fetchData<User[]>('https://api.example.com/users');
if (result.ok) {
  console.log(result.value);
}

// HOVER TEST: Callback type docs
withCallback(
  () => ({ id: 1, name: 'Test' }),
  (err, result) => {
    if (err) console.error(err);
    else console.log(result);
  }
);

// HOVER TEST: Dual generic docs
const doubled = transform([1, 2, 3], (n) => n * 2);
console.log(doubled);

// TYPE TEST: Config type from generated .d.ts
const config: Config = {
  name: 'my-app',
  options: { retries: 3 },
};
configure(config);

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: Class @example - did it survive generation?
interface Item {
  id: number;
  name: string;
}

const store = new DataStore<Item>([{ id: 1, name: 'Alice' }]);
store.add({ id: 2, name: 'Bob' });
const found = store.find((item) => item.id === 1);

// TYPE TEST: EventMap from generated .d.ts
store.on('data', (event) => {
  console.log('Data:', event.payload);
});

store.on('error', (event) => {
  console.error(`Error ${event.code}: ${event.message}`);
});

console.log('jsdoc-emit-dts test complete');
