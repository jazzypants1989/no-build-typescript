/**
 * Test file for: hybrid-import-type (JavaScript version)
 * Approach: Complex types in .d.ts, imported via @import in JSDoc
 *
 * KEY QUESTIONS:
 * - Do plain JS files get full IntelliSense from .d.ts?
 * - Do @example blocks appear in hover tooltips?
 * - Does autocomplete work for methods and properties?
 * - Do type imports via JSDoc work correctly?
 *
 * TEST INSTRUCTIONS:
 * 1. Hover over functions/methods - check @example and type hints
 * 2. Cmd+Click to test go-to-definition
 * 3. Test autocomplete on store.add(), store.find(), etc.
 * 4. Verify generic type inference works
 */

// TypeScript 5.5+ @import syntax for type-only imports
/** @import { Config, Result, Callback } from '@nobuild-exp/hybrid-import-type' */

import {
  greet,
  fetchData,
  withCallback,
  transform,
  configure,
  DataStore,
} from "@nobuild-exp/hybrid-import-type"

// ============================================================================
// FUNCTION TESTS
// ============================================================================

// HOVER TEST: Where does @example come from - .js or .d.ts?
// GO-TO-DEF: Where does it jump - .js or .d.ts?
const message = greet("World")
console.log(message)

// HOVER TEST: Generic type resolution even in plain JS
// Note: checkJs is enabled in tsconfig.json, so this file gets full type checking
const result = await fetchData("https://api.example.com/users")
if (result.ok) {
  console.log(result.value)
} else {
  console.error(result.error)
}

// HOVER TEST: Callback type imported via @import
// TypeScript LSP should show full type signature
withCallback(
  () => ({ id: 1, name: "Test" }),
  (err, result) => {
    if (err) console.error(err)
    else console.log(result)
  }
)

// HOVER TEST: Transform function
// AUTOCOMPLETE TEST: Type 'transform(' and see parameter hints
const doubled = transform([1, 2, 3], (n) => n * 2)
console.log(doubled)

// JSDOC TYPE TEST: Using @type with @import (TypeScript 5.5+ syntax)
/** @type {Config} */
const config = {
  name: "my-app",
  options: { retries: 3 },
  error: true,
}
configure(config)

// ============================================================================
// CLASS TESTS
// ============================================================================

// HOVER TEST: Class documentation
// AUTOCOMPLETE TEST: Type 'new DataStore(' to see constructor hints
const store = new DataStore([{ id: 1, name: "Alice" }])

// AUTOCOMPLETE TEST: Type 'store.' to see all available methods
store.add({ id: 2, name: "Bob" })

// HOVER TEST: Method documentation and generics
const found = store.find((item) => item.id === 1)

// EVENT HANDLER TEST: EventMap types should provide autocomplete for event names
// AUTOCOMPLETE TEST: After 'store.on(' you should see 'data' and 'error' suggested
store.on("data", (event) => {
  // AUTOCOMPLETE TEST: Type 'event.' to see 'payload' property
  console.log("Data:", event.payload)
})

store.on("error", (event) => {
  // AUTOCOMPLETE TEST: Type 'event.' to see 'code' and 'message' properties
  console.error(`Error ${event.code}: ${event.message}`)
})

// ============================================================================
// ADDITIONAL JS-SPECIFIC TESTS
// ============================================================================

// TYPE ANNOTATION TEST: Result type demonstrates discriminated union handling
// The Result<T> type is defined in the .d.ts and imported via JSDoc
/** @type {Result<string>} */
const typedResult =
  Math.random() > 0.5
    ? { ok: true, value: "success" }
    : { ok: false, error: new Error("failed") }

// Generic discriminated union narrowing works in JS too!
if (typedResult.ok) {
  console.log("Success:", typedResult.value) // TypeScript knows 'value' is a string here.
} else {
  console.error("Error:", typedResult.error) // TypeScript knows 'error' is an Error here.
}

// JSDOC TYPE ANNOTATION TEST: Callbacks need explicit types (required for checkJs)
// At least you don't have to define each parameter separately!
/** @type {Callback<number>} */
const myCallback = (err, result) => {
  if (err) console.error(err.message)
  else console.log("Result:", result)
}

console.log("hybrid-import-type JavaScript test complete")
