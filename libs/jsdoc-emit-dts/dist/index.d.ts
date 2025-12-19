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
export function greet(name: string): string;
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
export function fetchData<T>(url: string): Promise<Result<T>>;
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
export function withCallback<T>(fn: () => T, cb: Callback<T>): void;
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
export function transform<T, U>(items: T[], mapper: (item: T, index: number) => U): U[];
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
export function configure(config: Config): void;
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
export class DataStore<T> {
    /**
     * Create a new DataStore.
     *
     * @param {T[]} [initial=[]] - Initial items to populate the store.
     */
    constructor(initial?: T[]);
    /**
     * The items stored in the data store.
     * @type {T[]}
     */
    items: T[];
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
    add(item: T): void;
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
    find(predicate: (item: T) => boolean): T | undefined;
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
    on<K extends keyof EventMap>(event: K, handler: (data: EventMap[K]) => void): void;
    /**
     * Signal that operations are complete.
     *
     * @returns {void}
     */
    complete(): void;
    #private;
}
/**
 * A result type that represents either success or failure.
 */
export type Result<T, E = Error> = ({
    ok: true;
    value: T;
} | {
    ok: false;
    error: E;
});
/**
 * Configuration options for the library.
 */
export type Config = {
    /**
     * - The application name.
     */
    name: string;
    /**
     * - Optional configuration options.
     */
    options?: {
        /**
         * - Number of retry attempts.
         */
        retries?: number | undefined;
        /**
         * - Timeout in milliseconds.
         */
        timeout?: number | undefined;
        /**
         * - Error callback handler.
         */
        onError?: ((error: Error) => void) | undefined;
    } | undefined;
};
/**
 * A callback function type for async operations.
 */
export type Callback<T> = (err: Error | null, result: T | null) => void;
/**
 * Event map defining the shape of each event's payload.
 */
export type EventMap = {
    /**
     * - Data event with arbitrary payload.
     */
    data: {
        payload: unknown;
    };
    /**
     * - Error event with message and code.
     */
    error: {
        message: string;
        code: number;
    };
    /**
     * - Done event with no payload.
     */
    done: void;
};
//# sourceMappingURL=index.d.ts.map