/**
 * HttpMethod type defines the supported HTTP methods.
 * @typedef {'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'} HttpMethod
 */
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

/**
 * HttpRequestConfig interface defines the configuration for an HTTP request.
 * @property {string} url - The request URL (without query params).
 * @property {HttpMethod} method - The HTTP method.
 * @property {Record<string, string>} [headers] - Optional request headers.
 * @property {Record<string, string | number | boolean | undefined>} [params] - Optional query parameters; `undefined` values are omitted.
 * @property {TBody} [body] - Optional request body, serialized as JSON.
 * @property {number} [timeoutMs] - Optional timeout in milliseconds; falls back to the default.
 * @property {AbortSignal} [signal] - Optional external abort signal.
 * @template TBody - The request body type. Defaults to `unknown`.
 */
export interface HttpRequestConfig<TBody = unknown> {
  url: string
  method: HttpMethod
  headers?: Record<string, string>
  params?: Record<string, string | number | boolean | undefined>
  body?: TBody
  timeoutMs?: number
  signal?: AbortSignal
}

/**
 * HttpResponse interface defines the shape of a successful HTTP response.
 * @property {TData} data - The parsed response body.
 * @property {number} status - The HTTP status code.
 * @property {Headers} headers - The response headers.
 * @template TData - The response data type. Defaults to `unknown`.
 */
export interface HttpResponse<TData = unknown> {
  data: TData
  status: number
  headers: Headers
}

/**
 * HttpMiddleware type defines a chain-of-responsibility middleware for intercepting requests/responses.
 * @template TData - The response data type. Defaults to `unknown`.
 * @param {HttpRequestConfig} config - The outgoing request configuration.
 * @param {(nextConfig: HttpRequestConfig) => Promise<HttpResponse<TData>>} next - Invokes the next middleware or the terminal dispatcher.
 * @returns {Promise<HttpResponse<TData>>} The resolved response.
 */
export type HttpMiddleware = <TData = unknown>(
  config: HttpRequestConfig,
  next: (nextConfig: HttpRequestConfig) => Promise<HttpResponse<TData>>,
) => Promise<HttpResponse<TData>>