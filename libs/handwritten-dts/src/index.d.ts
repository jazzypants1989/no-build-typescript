/**
 * A result type that represents either success or failure.
 */
export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E }

/**
 * Configuration options for the library.
 */
export interface Config {
  /** The application name. */
  name: string
  /** Optional configuration options. */
  options?: {
    /** Number of retry attempts. */
    retries?: number
    /** Timeout in milliseconds. */
    timeout?: number
    /** Error callback handler. */
    onError?: (error: Error) => void
  }
}

/**
 * A callback function type for async operations.
 */
export type Callback<T> = (err: Error | null, result: T | null) => void

/**
 * Event map defining the shape of each event's payload.
 */
export interface EventMap {
  /** Data event with arbitrary payload. */
  data: { payload: unknown }
  /** Error event with message and code. */
  error: { message: string; code: number }
  /** Done event with no payload. */
  done: void
}

/**
 * Greet a person by name.
 *
 * A simple function that returns a greeting message for the given name.
 *
 * @param name - The name of the person to greet.
 * @returns A greeting message.
 *
 * @example
 * ```ts
 * import { greet } from '@nobuild-exp/handwritten-dts';
 *
 * const message = greet('World');
 * console.log(message); // "Hello, World!"
 * ```
 */
export function greet(name: string): string

/**
 * Fetch data from a URL and return a Result type.
 *
 * This is an async function that demonstrates generic return types
 * with the Result pattern for error handling.
 *
 * @param url - The URL to fetch data from.
 * @returns A promise resolving to a Result containing the data or an error.
 *
 * @example
 * ```ts
 * import { fetchData } from '@nobuild-exp/handwritten-dts';
 *
 * const result = await fetchData<User[]>('https://api.example.com/users');
 * if (result.ok) {
 *   console.log(result.value); // The fetched data
 * } else {
 *   console.error(result.error); // The error
 * }
 * ```
 */
export function fetchData<T>(url: string): Promise<Result<T>>

/**
 * Execute a function and pass the result to a callback.
 *
 * Demonstrates callback-style async patterns with generic types.
 *
 * @param fn - The function to execute.
 * @param cb - The callback to receive the result.
 *
 * @example
 * ```ts
 * import { withCallback } from '@nobuild-exp/handwritten-dts';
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
export function withCallback<T>(fn: () => T, cb: Callback<T>): void

/**
 * Transform an array of items using a mapper function.
 *
 * A higher-order function demonstrating dual generic type parameters.
 *
 * @param items - The array of items to transform.
 * @param mapper - The transformation function.
 * @returns The transformed array.
 *
 * @example
 * ```ts
 * import { transform } from '@nobuild-exp/handwritten-dts';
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
export function transform<T, U>(
  items: T[],
  mapper: (item: T, index: number) => U
): U[]

/**
 * Configure the library with the given options.
 *
 * @param config - The configuration object.
 *
 * @example
 * ```ts
 * import { configure } from '@nobuild-exp/handwritten-dts';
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
export function configure(config: Config): void

/**
 * A generic data store with typed event handling.
 *
 * Demonstrates class generics, property types, and complex method signatures.
 *
 * @example
 * ```ts
 * import { DataStore } from '@nobuild-exp/handwritten-dts';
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
  /** The items stored in the data store. */
  items: T[]

  /**
   * Create a new DataStore.
   *
   * @param initial - Initial items to populate the store.
   */
  constructor(initial?: T[])

  /**
   * Add an item to the store.
   *
   * @param item - The item to add.
   *
   * @example
   * ```ts
   * store.add({ id: 3, name: 'Charlie' });
   * ```
   */
  add(item: T): void

  /**
   * Find an item in the store matching the predicate.
   *
   * @param predicate - The search predicate function.
   * @returns The found item or undefined.
   *
   * @example
   * ```ts
   * const user = store.find(item => item.name === 'Alice');
   * ```
   */
  find(predicate: (item: T) => boolean): T | undefined

  /**
   * Register an event handler for a specific event type.
   *
   * @param event - The event name to listen for.
   * @param handler - The event handler function.
   *
   * @example
   * ```ts
   * store.on('error', (event) => {
   *   console.error(`Error ${event.code}: ${event.message}`);
   * });
   *
   * store.on('done', () => {
   *   console.log('Operation complete');
   * });
   * ```
   */
  on<K extends keyof EventMap>(
    event: K,
    handler: (data: EventMap[K]) => void
  ): void

  /**
   * Signal that operations are complete.
   */
  complete(): void
}

/**
 * This function has DIFFERENT @example in .js vs .d.ts
 * The .js says "FROM JS FILE" and the .d.ts says "FROM DTS FILE"
 *
 * @param name - The name parameter
 * @returns A string
 *
 * @example
 * ```ts
 * // !!! THIS EXAMPLE IS FROM THE .D.TS FILE !!!
 * // If you see this in VS Code hover, the .d.ts file wins
 * exampleConflict('dts-wins');
 * ```
 */
export function exampleConflict(name: string): string

export function anotherExample(dang: string): string
