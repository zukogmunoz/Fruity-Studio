import { composeMiddlewares, executeHttpRequest } from '../lib'
import type { HttpClient } from '../ports'
import type { HttpMiddleware, HttpRequestConfig } from '../types'

/**
 * @file fetch-http-client.adapter.ts
 * @description Hexagonal `HttpClient` adapter factory backed by `fetch` and composable middlewares.
 */

/**
 * Creates a Fetch-based `HttpClient` adapter with an optional middleware pipeline.
 *
 * The returned client exposes `get`, `post`, `put`, `patch`, and `delete`. Every call
 * is routed through the composed middleware pipeline and terminated by `executeHttpRequest`,
 * which handles URL building, timeouts via `AbortController`, response parsing, and
 * normalized `AppError`s.
 *
 * @param {HttpMiddleware[]} [middlewares=[]] - Middlewares applied to every request, executed in order.
 * @returns {HttpClient} A configured `HttpClient` instance.
 *
 * @example
 * ```ts
 * const client = createFetchHttpClient([authMiddleware, loggerMiddleware])
 * const { data } = await client.get<User[]>('/users', { params: { page: 1 } })
 * ```
 */
export function createFetchHttpClient(middlewares: HttpMiddleware[] = []): HttpClient {
  /**
   * Executes a request through the middleware pipeline.
   * @template TData - The expected response data type.
   * @param {HttpRequestConfig} config - The request configuration.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  const execute = <TData = unknown>(config: HttpRequestConfig) =>
    composeMiddlewares<TData>(middlewares, executeHttpRequest<TData>)(config)

  return {
    get: (url, config) => execute({ ...config, url, method: 'GET' }),
    post: (url, body, config) => execute({ ...config, url, method: 'POST', body }),
    put: (url, body, config) => execute({ ...config, url, method: 'PUT', body }),
    patch: (url, body, config) => execute({ ...config, url, method: 'PATCH', body }),
    delete: (url, config) => execute({ ...config, url, method: 'DELETE' }),
  }
}