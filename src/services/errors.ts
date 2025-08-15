// app/services/errors.ts
export class ApiError extends Error {
  constructor(
    public status: number,
    public statusText: string,
    public detail?: unknown
  ) {
    super(`${status} ${statusText}`);
    this.name = 'ApiError';
  }
}
