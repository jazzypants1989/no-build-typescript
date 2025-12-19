/**
 * Greet a person by name.
 *
 * @param {string} name - The name of the person to greet.
 * @returns {string} A greeting message.
 *
 * @example
 * ```js
 * import { greet } from '@nobuild-exp/exports-types-condition';
 * console.log(greet('World')); // "Hello, World!"
 * ```
 */
export function greet(name) {
  return `Hello, ${name}!`;
}

/**
 * @template T
 * @param {string} url
 * @returns {Promise<import('./index.js').Result<T>>}
 */
export async function fetchData(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { ok: false, error: new Error(`HTTP ${response.status}`) };
    }
    const data = await response.json();
    return { ok: true, value: data };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err : new Error(String(err)) };
  }
}

/**
 * @template T
 * @param {() => T} fn
 * @param {import('./index.js').Callback<T>} cb
 * @returns {void}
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
 * @template T
 * @template U
 * @param {T[]} items
 * @param {(item: T, index: number) => U} mapper
 * @returns {U[]}
 */
export function transform(items, mapper) {
  return items.map(mapper);
}

/**
 * @param {import('./index.js').Config} config
 * @returns {void}
 */
export function configure(config) {
  console.log('Configured:', config.name, config.options);
}

/**
 * @template T
 */
export class DataStore {
  /** @type {T[]} */
  items;

  /** @type {Map<string, Function[]>} */
  #handlers = new Map();

  /** @param {T[]} [initial=[]] */
  constructor(initial = []) {
    this.items = [...initial];
  }

  /** @param {T} item */
  add(item) {
    this.items.push(item);
    this.#emit('data', { payload: item });
  }

  /**
   * @param {(item: T) => boolean} predicate
   * @returns {T | undefined}
   */
  find(predicate) {
    return this.items.find(predicate);
  }

  /**
   * @template {keyof import('./index.js').EventMap} K
   * @param {K} event
   * @param {(data: import('./index.js').EventMap[K]) => void} handler
   */
  on(event, handler) {
    const handlers = this.#handlers.get(event) || [];
    handlers.push(handler);
    this.#handlers.set(event, handlers);
  }

  /**
   * @template {keyof import('./index.js').EventMap} K
   * @param {K} event
   * @param {import('./index.js').EventMap[K]} data
   */
  #emit(event, data) {
    const handlers = this.#handlers.get(event) || [];
    for (const handler of handlers) {
      handler(data);
    }
  }

  complete() {
    this.#emit('done', undefined);
  }
}
