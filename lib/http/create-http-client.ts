import { createFetchHttpClient } from './adapters'
import { defaultHeadersMiddleware, devLoggingMiddleware } from './middleware'
import type { HttpClient } from './ports'

/**
 * Factory function to create an `HttpClient` instance with default middlewares.
 * @returns An `HttpClient` instance.
 */
export function createHttpClient(): HttpClient {
  return createFetchHttpClient([defaultHeadersMiddleware, devLoggingMiddleware])
}
