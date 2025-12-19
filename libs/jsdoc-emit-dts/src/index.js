// @ts-check

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

/**
 * A result type that represents either success or failure.
 *
 * @template T - The type of the success value
 * @template [E=Error] - The type of the error (defaults to Error)
 * @typedef {({ ok: true; value: T } | { ok: false; error: E })} Result
 */

/**
 * Configuration options for the library.
 *
 * @typedef {Object} Config
 * @property {string} name - The application name.
 * @property {Object} [options] - Optional configuration options.
 * @property {number} [options.retries] - Number of retry attempts.
 * @property {number} [options.timeout] - Timeout in milliseconds.
 * @property {(error: Error) => void} [options.onError] - Error callback handler.
 */

/**
 * A callback function type for async operations.
 *
 * @template T
 * @callback Callback
 * @param {Error | null} err - The error if one occurred, null otherwise.
 * @param {T | null} result - The result if successful, null otherwise.
 * @returns {void}
 */

/**
 * Event map defining the shape of each event's payload.
 *
 * @typedef {Object} EventMap
 * @property {{ payload: unknown }} data - Data event with arbitrary payload.
 * @property {{ message: string; code: number }} error - Error event with message and code.
 * @property {void} done - Done event with no payload.
 */

// ============================================================================
// FUNCTIONS
// ============================================================================

/**
 * Greet a person by name.
 *
 * A simple function that returns a greeting message for the given name.
 *
 * @param {string} name - The name of the person to greet.
 * @returns {string} A greeting message.
 *
 * @example
 * ```js
 * import { greet } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * const message = greet('World');
 * console.log(message); // "Hello, World!"
 * ```
 */
export function greet(name) {
  return `Hello, ${name}!`;
}

/**
 * Fetch data from a URL and return a Result type.
 *
 * This is an async function that demonstrates generic return types
 * with the Result pattern for error handling.
 *
 * @template T - The expected type of the fetched data.
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<Result<T>>} A promise resolving to a Result containing the data or an error.
 *
 * @example
 * ```js
 * import { fetchData } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * const result = await fetchData('https://api.example.com/users');
 * if (result.ok) {
 *   console.log(result.value); // The fetched data
 * } else {
 *   console.error(result.error); // The error
 * }
 * ```
 */
export async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { ok: false, error: new Error(`HTTP ${response.status}`) };
    }
    /** @type {T} */
    const data = await response.json();
    return { ok: true, value: data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * Execute a function and pass the result to a callback.
 *
 * Demonstrates callback-style async patterns with generic types.
 *
 * @template T - The return type of the function.
 * @param {() => T} fn - The function to execute.
 * @param {Callback<T>} cb - The callback to receive the result.
 * @returns {void}
 *
 * @example
 * ```js
 * import { withCallback } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * withCallback(
 *   () => ({ id: 1, name: 'Test' }),
 *   (err, result) => {
 *     if (err) {
 *       console.error('Error:', err);
 *     } else {
 *       console.log('Result:', result);
 *     }
 *   }
 * );
 * ```
 */
export function withCallback(fn, cb) {
  try {
    const result = fn();
    cb(null, result);
  } catch (err) {
    cb(err instanceof Error ? err : new Error(String(err)), null);
  }
}

/**
 * Transform an array of items using a mapper function.
 *
 * A higher-order function demonstrating dual generic type parameters.
 *
 * @template T - The type of input items.
 * @template U - The type of output items.
 * @param {T[]} items - The array of items to transform.
 * @param {(item: T, index: number) => U} mapper - The transformation function.
 * @returns {U[]} The transformed array.
 *
 * @example
 * ```js
 * import { transform } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * const numbers = [1, 2, 3];
 * const doubled = transform(numbers, (n) => n * 2);
 * console.log(doubled); // [2, 4, 6]
 *
 * const users = [{ name: 'Alice' }, { name: 'Bob' }];
 * const names = transform(users, (user, index) => `${index}: ${user.name}`);
 * console.log(names); // ['0: Alice', '1: Bob']
 * ```
 */
export function transform(items, mapper) {
  return items.map(mapper);
}

/**
 * Configure the library with the given options.
 *
 * @param {Config} config - The configuration object.
 * @returns {void}
 *
 * @example
 * ```js
 * import { configure } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * configure({
 *   name: 'my-app',
 *   options: {
 *     retries: 3,
 *     timeout: 5000,
 *     onError: (err) => console.error('Error:', err)
 *   }
 * });
 * ```
 */
export function configure(config) {
  console.log('Configured:', config.name, config.options);
}

// ============================================================================
// CLASSES
// ============================================================================

/**
 * A generic data store with typed event handling.
 *
 * Demonstrates class generics, property types, and complex method signatures.
 *
 * @template T - The type of items stored in the data store.
 *
 * @example
 * ```js
 * import { DataStore } from '@nobuild-exp/jsdoc-emit-dts';
 *
 * const store = new DataStore([{ id: 1, name: 'Alice' }]);
 * store.add({ id: 2, name: 'Bob' });
 *
 * const found = store.find(item => item.id === 1);
 * console.log(found); // { id: 1, name: 'Alice' }
 *
 * store.on('data', (event) => {
 *   console.log('Data event:', event.payload);
 * });
 * ```
 */
export class DataStore {
  /**
   * The items stored in the data store.
   * @type {T[]}
   */
  items;

  /** @type {Map<string, Function[]>} */
  #handlers = new Map();

  /**
   * Create a new DataStore.
   *
   * @param {T[]} [initial=[]] - Initial items to populate the store.
   */
  constructor(initial = []) {
    this.items = [...initial];
  }

  /**
   * Add an item to the store.
   *
   * @param {T} item - The item to add.
   * @returns {void}
   *
   * @example
   * ```js
   * store.add({ id: 3, name: 'Charlie' });
   * ```
   */
  add(item) {
    this.items.push(item);
    this.#emit('data', { payload: item });
  }

  /**
   * Find an item in the store matching the predicate.
   *
   * @param {(item: T) => boolean} predicate - The search predicate function.
   * @returns {T | undefined} The found item or undefined.
   *
   * @example
   * ```js
   * const user = store.find(item => item.name === 'Alice');
   * ```
   */
  find(predicate) {
    return this.items.find(predicate);
  }

  /**
   * Register an event handler for a specific event type.
   *
   * @template {keyof EventMap} K
   * @param {K} event - The event name to listen for.
   * @param {(data: EventMap[K]) => void} handler - The event handler function.
   * @returns {void}
   *
   * @example
   * ```js
   * store.on('error', (event) => {
   *   console.error(`Error ${event.code}: ${event.message}`);
   * });
   *
   * store.on('done', () => {
   *   console.log('Operation complete');
   * });
   * ```
   */
  on(event, handler) {
    const handlers = this.#handlers.get(event) || [];
    handlers.push(handler);
    this.#handlers.set(event, handlers);
  }

  /**
   * Emit an event to all registered handlers.
   *
   * @template {keyof EventMap} K
   * @param {K} event - The event name.
   * @param {EventMap[K]} data - The event data.
   */
  #emit(event, data) {
    const handlers = this.#handlers.get(event) || [];
    for (const handler of handlers) {
      handler(data);
    }
  }

  /**
   * Signal that operations are complete.
   *
   * @returns {void}
   */
  complete() {
    this.#emit('done', undefined);
  }
}
