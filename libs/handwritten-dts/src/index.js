// Minimal implementation - types are in index.d.ts

export function greet(name) {
  return `Hello, ${name}!`;
}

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

export function withCallback(fn, cb) {
  try {
    const result = fn();
    cb(null, result);
  } catch (err) {
    cb(err instanceof Error ? err : new Error(String(err)), null);
  }
}

export function transform(items, mapper) {
  return items.map(mapper);
}

export function configure(config) {
  console.log('Configured:', config.name, config.options);
}

export class DataStore {
  items;
  #handlers = new Map();

  constructor(initial = []) {
    this.items = [...initial];
  }

  add(item) {
    this.items.push(item);
    this.#emit('data', { payload: item });
  }

  find(predicate) {
    return this.items.find(predicate);
  }

  on(event, handler) {
    const handlers = this.#handlers.get(event) || [];
    handlers.push(handler);
    this.#handlers.set(event, handlers);
  }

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

// Re-export the conflict test function
export { exampleConflict } from './example-conflict.js';
