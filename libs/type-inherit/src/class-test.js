/**
 * Test: Does @type work for class methods?
 */

/** @import * as Types from './index.js' */

// Approach A: @type on each method
export class StoreA {
  /** @type {Types.Config[]} */
  items = [];

  /** @type {(item: Types.Config) => void} */
  add(item) {
    this.items.push(item);
  }
}

// Approach B: Can we type the whole class?
// This probably doesn't work...
/** @type {Types.DataStore} */  // DataStore doesn't exist in our test d.ts
export class StoreB {
  items = [];
  add(item) {
    this.items.push(item);
  }
}
