/**
 * Configuration options.
 */
export interface Config {
  /** Server port number */
  port: number;
  /** Hostname to bind to */
  host?: string;
  /** Enable debug logging */
  debug?: boolean;
}

/**
 * Result of an operation.
 */
export interface Result<T> {
  /** Whether the operation succeeded */
  ok: boolean;
  /** The result value (if ok) */
  value?: T;
  /** Error message (if not ok) */
  error?: string;
}

/**
 * Create a greeting message.
 *
 * @param name - The name to greet
 * @returns A greeting string
 *
 * @example
 * ```ts
 * greet('World'); // "Hello, World!"
 * ```
 */
export declare function greet(name: string): string;

/**
 * Process configuration and return a result.
 *
 * @param config - The configuration object
 * @returns A result indicating success or failure
 *
 * @example
 * ```ts
 * const result = processConfig({ port: 3000 });
 * if (result.ok) {
 *   console.log('Config processed:', result.value);
 * }
 * ```
 */
export declare function processConfig(config: Config): Result<Config>;

/**
 * Transform items using a mapper function.
 *
 * @param items - Array of items to transform
 * @param mapper - Transformation function
 * @returns Transformed array
 *
 * @example
 * ```ts
 * transform([1, 2, 3], n => n * 2); // [2, 4, 6]
 * ```
 */
export declare function transform<T, U>(
  items: T[],
  mapper: (item: T, index: number) => U,
): U[];

/**
 * Find the first matching port starting from a given number.
 *
 * @param startPort - Port to start searching from
 * @param maxPort - Maximum port to try
 * @returns Available port or null
 *
 * @example
 * ```ts
 * const port = await findPort(3000);
 * ```
 */
export declare function findPort(
  startPort?: number,
  maxPort?: number,
): Promise<number | null>;
