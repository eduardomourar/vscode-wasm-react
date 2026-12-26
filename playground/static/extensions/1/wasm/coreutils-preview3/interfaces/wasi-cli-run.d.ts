/** @module Interface wasi:cli/run@0.3.0 **/
/**
 * @throws {Error & { payload: undefined }} The error of the result, as the `payload` of the thrown error.
 */
export function run(): Promise<void>;
