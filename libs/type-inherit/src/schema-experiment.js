/*
 * EXPERIMENT: Unified Schema Pattern
 *
 * Testing if createSchemaAs<T> allows the `@type {Types.fn}` pattern to work
 * for ALL schema functions, including combinators.
 */

/** @import * as Types from './schema-experiment.js' */

// ============================================================================
// Core: The Two createSchema Variants
// ============================================================================

/**
 * ORIGINAL: createSchema - infers T from validator return type
 * @template T
 * @param {(data: unknown, path: string[]) => T} validate
 * @returns {Types.Schema<T>}
 */
export function createSchema(validate) {
  return {
    parse(data) {
      return validate(data, []);
    },
    safeParse(data) {
      try {
        return { success: true, data: validate(data, []) };
      } catch (e) {
        return { success: false, error: /** @type {Error} */ (e) };
      }
    },
  };
}

/**
 * NEW: createSchemaAs - accepts T explicitly, doesn't infer from validator
 *
 * The key insight: This function has the SAME runtime behavior as createSchema,
 * but its TYPE signature doesn't tie T to the validator's return type.
 *
 * @template T
 * @param {(data: unknown, path: string[]) => unknown} validate
 * @returns {Types.Schema<T>}
 */
export function createSchemaAs(validate) {
  return {
    parse(data) {
      return /** @type {T} */ (validate(data, []));
    },
    safeParse(data) {
      try {
        return { success: true, data: /** @type {T} */ (validate(data, [])) };
      } catch (e) {
        return { success: false, error: /** @type {Error} */ (e) };
      }
    },
  };
}

// ============================================================================
// Simple Validators - Use createSchema (inference works fine)
// ============================================================================

/** @type {Types.string} */
export function string() {
  return createSchema((d, _p) => {
    if (typeof d !== "string") throw new Error("Expected string");
    return d; // Returns string, TypeScript infers Schema<string> ✓
  });
}

/** @type {Types.number} */
export function number() {
  return createSchema((d, _p) => {
    if (typeof d !== "number") throw new Error("Expected number");
    return d; // Returns number, TypeScript infers Schema<number> ✓
  });
}

// ============================================================================
// Combinators - Use createSchemaAs (trust outer return type)
// ============================================================================

// BEFORE: This would fail with `@type {Types.tuple}` because createSchema
// infers Schema<unknown[]> but tuple should return Schema<[T1, T2, ...]>
//
// AFTER: Using createSchemaAs, the return type comes from the @type annotation
// which specifies Schema<{ [K in keyof T]: Infer<T[K]> }>

/** @type {Types.tuple} */
export function tuple(...schemas) {
  // createSchemaAs<T> where T is inferred from @type {Types.tuple}'s return type
  return createSchemaAs((d, _p) => {
    if (!Array.isArray(d)) throw new Error("Expected array");
    if (d.length !== schemas.length) {
      throw new Error(`Expected ${schemas.length} items`);
    }

    // Returns unknown[] at runtime, but the TYPE is trusted from outer context
    const out = [];
    for (let i = 0; i < schemas.length; i++) {
      out.push(schemas[i].parse(d[i]));
    }
    return out;
  });
}

/** @type {Types.union} */
export function union(...schemas) {
  return createSchemaAs((d, _p) => {
    for (const schema of schemas) {
      try {
        return schema.parse(d);
      } catch {
        // Try next variant
      }
    }
    throw new Error("No variant matched");
  });
}

/** @type {Types.intersection} */
export function intersection(a, b) {
  return createSchemaAs((d, _p) => {
    const resultA = a.parse(d);
    const resultB = b.parse(d);

    if (typeof resultA === "object" && typeof resultB === "object") {
      return { ...resultA, ...resultB };
    }
    return resultA;
  });
}

/** @type {Types.pick} */
export function pick(shape, ...keys) {
  return createSchemaAs((d, _p) => {
    if (typeof d !== "object" || d === null) throw new Error("Expected object");

    /** @type {Record<string, unknown>} */
    const result = {};
    const obj = /** @type {Record<string, unknown>} */ (d);
    for (const key of keys) {
      const keyStr = /** @type {string} */ (key);
      if (keyStr in shape) {
        result[keyStr] = shape[keyStr].parse(obj[keyStr]);
      }
    }
    return result;
  });
}

// ============================================================================
// Consumer Test - Verify types flow correctly
// ============================================================================

// This would be in a test file:
export function _typeTest() {
  // Simple validators - should work
  const str = string();
  const num = number();

  // Tuple - THE CRITICAL TEST
  const t = tuple(str, num);

  // If this works, 'result' should be typed as [string, number]
  const result = t.parse(["hello", 42]);

  // These should have correct types:
  /** @type {string} */
  const first = result[0];
  /** @type {number} */
  const second = result[1];

  // Union test
  const u = union(str, num);
  /** @type {string | number} */
  const unionResult = u.parse("test");

  // Intersection test
  const i = intersection(
    /** @type {Types.Schema<{a: string}>} */ (/** @type {unknown} */ (null)),
    /** @type {Types.Schema<{b: number}>} */ (/** @type {unknown} */ (null)),
  );
  /** @type {{ a: string } & { b: number }} */
  const interResult = i.parse({});

  return { first, second, unionResult, interResult };
}
