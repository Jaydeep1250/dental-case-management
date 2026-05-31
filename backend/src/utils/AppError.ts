/**
 * Structured application error with HTTP status code.
 * Replaces the Object.assign(new Error(), { statusCode }) pattern.
 */
export class AppError extends Error {
  constructor(
    public readonly message: string,
    public readonly statusCode: number = 500
  ) {
    super(message);
    this.name = 'AppError';
    // Restore prototype chain (needed when extending built-ins in TypeScript)
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
