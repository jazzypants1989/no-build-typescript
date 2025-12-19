/**
 * Test: Can a .ts file import from pure-jsdoc and get types?
 *
 * The consumer has allowJs: true, so TypeScript SHOULD be able to
 * read JSDoc from the source .js files in node_modules.
 */

import { greet, DataStore, configure } from '@nobuild-exp/pure-jsdoc';

// TEST: Does TypeScript infer the return type as string?
const message = greet('World');

// VERIFIED: TypeScript correctly infers return type as string
// (Adding `const num: number = greet('test')` causes TS2322 as expected)

// TEST: Does TypeScript know about the Config type?
configure({
  name: 'test',
  options: { retries: 3 }
});

// TEST: Does the generic work?
interface Item { id: number; name: string }
const store = new DataStore<Item>([{ id: 1, name: 'Alice' }]);
store.add({ id: 2, name: 'Bob' });

// TEST: Is the predicate properly typed?
const found = store.find(item => item.id === 1);

console.log(message, found);
