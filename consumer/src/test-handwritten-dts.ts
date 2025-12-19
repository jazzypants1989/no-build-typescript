/**
 * Test file for: handwritten-dts
 * Approach: Minimal .js implementation + hand-crafted .d.ts with rich docs
 *
 * KEY QUESTION: Do @example blocks in .d.ts show in hover?
 *
 * TEST INSTRUCTIONS:
 * 1. Check if @example from .d.ts appears in hover (not from .js)
 * 2. Cmd+Click to test go-to-definition - should go to .d.ts
 * 3. Compare documentation quality to JSDoc approaches
 */

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from '@nobuild-exp/handwritten-dts';

// TYPE IMPORT TEST: Should work perfectly with hand-written .d.ts
import type { Config, Result, Callback, EventMap } from '@nobuild-exp/handwritten-dts';

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: @example from .d.ts should appear
// GO-TO-DEF: Should go to .d.ts (not .js source)
const message = greet('World');
console.log(message);

// HOVER TEST: Generic docs from .d.ts
interface User {
  id: number;
  name: string;
}
const result = await fetchData<User[]>('https://api.example.com/users');
if (result.ok) {
  console.log(result.value);
}

// HOVER TEST: Callback type from .d.ts
withCallback(
  () => ({ id: 1, name: 'Test' }),
  (err, result) => {
    if (err) console.error(err);
    else console.log(result);
  }
);

// HOVER TEST: Transform function docs
const doubled = transform([1, 2, 3], (n) => n * 2);
console.log(doubled);

// TYPE TEST: Interface from .d.ts
const config: Config = {
  name: 'my-app',
  options: { retries: 3, timeout: 5000 },
};
configure(config);

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: Class docs from .d.ts
interface Item {
  id: number;
  name: string;
}

const store = new DataStore<Item>([{ id: 1, name: 'Alice' }]);

// HOVER TEST: Method docs from .d.ts
store.add({ id: 2, name: 'Bob' });
const found = store.find((item) => item.id === 1);

// TYPE TEST: EventMap interface from .d.ts
store.on('data', (event) => {
  console.log('Data:', event.payload);
});

store.on('error', (event) => {
  console.error(`Error ${event.code}: ${event.message}`);
});

console.log('handwritten-dts test complete');
