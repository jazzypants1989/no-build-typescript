/**
 * EXPERIMENT: Unified Schema Pattern
 *
 * Goal: Make @type {Types.fn} work for ALL schema functions, including
 * combinators with complex mapped return types.
 *
 * Key insight: If createSchemaAs<T> accepts T explicitly (not inferred
 * from validator), then the outer function's return type constraint
 * can flow through.
 */

// ============================================================================
// Core Types (simplified from make-a/schema)
// ============================================================================

/** Schema that validates and parses data of type T */
export interface Schema<T> {
  parse(data: unknown): T;
  safeParse(
    data: unknown,
  ): { success: true; data: T } | { success: false; error: Error };
}

/** Infer the output type from a schema */
export type Infer<T extends Schema<unknown>> = T extends Schema<infer U> ? U
  : never;

// ============================================================================
// The Two createSchema Variants
// ============================================================================

/**
 * ORIGINAL: createSchema - infers T from validator return type
 *
 * Works for simple schemas where the validator's return type matches
 * what we want Schema<T> to be.
 */
export declare function createSchema<T>(
  validate: (data: unknown, path: string[]) => T,
): Schema<T>;

/**
 * NEW: createSchemaAs - accepts T explicitly, doesn't infer from validator
 *
 * The validator returns `unknown` (or whatever), but we TRUST that the
 * outer function's return type constraint provides the correct T.
 *
 * This is the key to making @type {Types.fn} work for combinators.
 */
export declare function createSchemaAs<T>(
  validate: (data: unknown, path: string[]) => unknown,
): Schema<T>;

// ============================================================================
// Simple Validators (work with both patterns)
// ============================================================================

/**
 * String validator - simple case where validator return matches T
 */
export declare function string(): Schema<string>;

/**
 * Number validator - simple case
 */
export declare function number(): Schema<number>;

// ============================================================================
// Combinators (the hard case - these need createSchemaAs)
// ============================================================================

/**
 * Tuple validator - maps each schema position to its inferred type
 *
 * This is the canonical "hard case":
 * - Input: Schema<string>, Schema<number>
 * - Output: Schema<[string, number]>
 *
 * The mapped type `{ [K in keyof T]: Infer<T[K]> }` can't be inferred
 * from the validator which returns `unknown[]`.
 */
export declare function tuple<T extends Schema<unknown>[]>(
  ...schemas: T
): Schema<{ [K in keyof T]: Infer<T[K]> }>;

/**
 * Union validator - value must match one of the schemas
 */
export declare function union<T extends Schema<unknown>[]>(
  ...schemas: T
): Schema<Infer<T[number]>>;

/**
 * Intersection validator - value must match both schemas
 */
export declare function intersection<A, B>(
  a: Schema<A>,
  b: Schema<B>,
): Schema<A & B>;

/**
 * Pick keys from an object schema
 */
export declare function pick<
  T extends Record<string, Schema<unknown>>,
  K extends keyof T,
>(
  shape: T,
  ...keys: K[]
): Schema<{ [P in K]: Infer<T[P]> }>;
