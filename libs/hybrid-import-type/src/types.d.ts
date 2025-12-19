/**
 * A result type that represents either success or failure.
 */
export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

/**
 * Configuration options for the library.
 */
export interface Config {
  /** The application name. */
  name: string;
  /** Optional configuration options. */
  options?: {
    /** Number of retry attempts. */
    retries?: number;
    /** Timeout in milliseconds. */
    timeout?: number;
    /** Error callback handler. */
    onError?: (error: Error) => void;
  };
}

/**
 * A callback function type for async operations.
 */
export type Callback<T> = (err: Error | null, result: T | null) => void;

/**
 * Event map defining the shape of each event's payload.
 */
export interface EventMap {
  /** Data event with arbitrary payload. */
  data: { payload: unknown };
  /** Error event with message and code. */
  error: { message: string; code: number };
  /** Done event with no payload. */
  done: void;
}
