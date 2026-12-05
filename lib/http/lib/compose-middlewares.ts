import type { HttpMiddleware, HttpRequestConfig, HttpResponse } from '../types'

/**
 * @file compose-middlewares.ts
 * @description Pure function that composes an array of `HttpMiddleware` around a terminal dispatcher.
 */

/**
 * Composes HTTP middlewares from right to left around a terminal request handler.
 *
 * @template TData - Expected response data type.
 * @param {HttpMiddleware[]} middlewares - Ordered list of middlewares to apply.
 * @param {(config: HttpRequestConfig) => Promise<HttpResponse<TData>>} dispatch - Terminal request executor.
 * @returns {(config: HttpRequestConfig) => Promise<HttpResponse<TData>>} Composed request pipeline.
 */
export function composeMiddlewares<TData = unknown>(
  middlewares: HttpMiddleware[],
  dispatch: (config: HttpRequestConfig) => Promise<HttpResponse<TData>>,
): (config: HttpRequestConfig) => Promise<HttpResponse<TData>> {
  return middlewares.reduceRight<
    (config: HttpRequestConfig) => Promise<HttpResponse<TData>>
  >(
    (next, middleware) => (config) => middleware<TData>(config, next),
    dispatch,
  )
}
