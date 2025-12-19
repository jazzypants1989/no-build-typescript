/**
 * TEST: Type-inherit pattern consumer experience
 *
 * This tests the CONSUMER experience when the library uses
 * the @type {Types.fn} pattern in .js files.
 *
 * EXPECTED: Consumers should see full documentation from .d.ts
 */

import {
  type Config,
  findPort,
  greet,
  processConfig,
  type Result,
  transform,
} from "@nobuild-exp/type-inherit";

// HOVER TEST: Do you see the @example from .d.ts?
const greeting = greet("World");
console.log(greeting);

// HOVER TEST: Do you see the Config interface documentation?
const config: Config = {
  port: 3000,
  host: "localhost",
  debug: true,
};

// HOVER TEST: Do you see processConfig's @example?
const result = processConfig(config);
if (result.ok && result.value) {
  console.log("Processed:", result.value.port);
}

// GENERIC TEST: Does transform's inference work?
const numbers = [1, 2, 3];
const doubled = transform(numbers, (n) => n * 2);
//    ^? Should be number[]

const strings = transform(numbers, (n) => String(n));
//    ^? Should be string[]

// ASYNC TEST: Does findPort work correctly?
async function main() {
  const port = await findPort(3000);
  //    ^? Should be number | null
  if (port !== null) {
    console.log("Found port:", port);
  }
}

main();

/**
 * SUMMARY:
 *
 * If this file type-checks AND you see documentation on hover,
 * then the @type {Types.fn} pattern provides:
 * - ✅ Full consumer documentation
 * - ✅ Correct type inference
 * - ✅ Generic type preservation
 *
 * The remaining question is the INTERNAL DX in the .js files.
 * Open libs/type-inherit/src/index.js to test that.
 */
