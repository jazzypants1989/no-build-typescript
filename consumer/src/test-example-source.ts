/**
 * CRITICAL TEST: Where does @example documentation come from?
 *
 * This file tests the core question: When .js and .d.ts both exist,
 * which one provides the hover documentation in VS Code?
 */

// Test 1: @example that survived .d.ts generation (jsdoc-emit-dts)
// The source .js has the @example, and tsc copied it to the .d.ts
// HOVER HERE: Does it say "FROM THE SOURCE .JS FILE"?
import { exampleFromSource } from "@nobuild-exp/jsdoc-emit-dts/example-source-test.js"
exampleFromSource("test")

// Test 2: @example conflict (handwritten-dts)
// The .js says "FROM JS FILE" and .d.ts says "FROM DTS FILE"
// HOVER HERE: Which message do you see?
import { exampleConflict, anotherExample } from "@nobuild-exp/handwritten-dts"
exampleConflict("test")

anotherExample("dang")

/**
 * EXPECTED RESULTS:
 *
 * If .d.ts wins (most likely):
 *   - exampleFromSource: Shows "FROM THE SOURCE .JS FILE" (it's in generated .d.ts)
 *   - exampleConflict: Shows "FROM THE .D.TS FILE"
 *
 * If .js wins (less likely, but possible with allowJs):
 *   - exampleFromSource: Shows "FROM THE SOURCE .JS FILE"
 *   - exampleConflict: Shows "FROM THE .JS FILE"
 *
 * The exampleConflict test definitively answers which source wins.
 */
