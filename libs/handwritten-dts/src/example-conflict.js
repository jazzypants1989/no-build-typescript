/**
 * This function has DIFFERENT @example in .js vs .d.ts
 * The .js says "FROM JS FILE" and the .d.ts says "FROM DTS FILE"
 *
 * @param {string} name
 * @returns {string}
 *
 * @example
 * ```js
 * // !!! THIS EXAMPLE IS FROM THE .JS FILE !!!
 * // If you see this in VS Code hover, the .js file wins
 * exampleConflict('js-wins');
 * ```
 *
 * @example
 * ```js
 * const poop = '💩'
 * exampleConflict(poop)
 * ```
 */
export function exampleConflict(name) {
  return `Conflict: ${name}`
}

/**
 * This one has a long description in the .js file, but NO description in the .d.ts
 *
 * @param {string} dang
 * @returns {string}
 *
 * @example
 * ```js
 * const wasteOfTime = 'trying to add a bunch of documentation that just gets stripped out';
 * anotherExample(wasteOfTime);
 * ```
 */
export function anotherExample(dang) {
  return `Another: ${dang}`
}
