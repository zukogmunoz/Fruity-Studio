import type { HttpRequestConfig, HttpResponse } from '../types'

/**
 * Hexagonal port for the HTTP client.
 * Allows swapping the implementation (fetch, axios, mock) without coupling services.
 *
 * @example
 * ```ts
 * const users = await client.get<User[]>('/users', { params: { page: 1 } })
 * await client.post<User, CreateUserBody>('/users', body)
 * ```
 */
export interface HttpClient {
  /**
   * Sends a GET request.
   * @template TData - The expected response data type.
   * @param {string} url - The request URL (without query params).
   * @param {Omit<HttpRequestConfig, 'url' | 'method' | 'body'>} [config] - Optional headers, params, timeout, or signal.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  get<TData = unknown>(
    url: string,
    config?: Omit<HttpRequestConfig, 'url' | 'method' | 'body'>,
  ): Promise<HttpResponse<TData>>

  /**
   * Sends a POST request.
   * @template TData - The expected response data type.
   * @template TBody - The request body type.
   * @param {string} url - The request URL (without query params).
   * @param {TBody} [body] - Optional request body, serialized as JSON.
   * @param {Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>} [config] - Optional headers, params, timeout, or signal.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  post<TData = unknown, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>,
  ): Promise<HttpResponse<TData>>

  /**
   * Sends a PUT request.
   * @template TData - The expected response data type.
   * @template TBody - The request body type.
   * @param {string} url - The request URL (without query params).
   * @param {TBody} [body] - Optional request body, serialized as JSON.
   * @param {Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>} [config] - Optional headers, params, timeout, or signal.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  put<TData = unknown, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>,
  ): Promise<HttpResponse<TData>>

  /**
   * Sends a PATCH request.
   * @template TData - The expected response data type.
   * @template TBody - The request body type.
   * @param {string} url - The request URL (without query params).
   * @param {TBody} [body] - Optional request body, serialized as JSON.
   * @param {Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>} [config] - Optional headers, params, timeout, or signal.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  patch<TData = unknown, TBody = unknown>(
    url: string,
    body?: TBody,
    config?: Omit<HttpRequestConfig<TBody>, 'url' | 'method' | 'body'>,
  ): Promise<HttpResponse<TData>>

  /**
   * Sends a DELETE request.
   * @template TData - The expected response data type.
   * @param {string} url - The request URL (without query params).
   * @param {Omit<HttpRequestConfig, 'url' | 'method' | 'body'>} [config] - Optional headers, params, timeout, or signal.
   * @returns {Promise<HttpResponse<TData>>} The resolved response.
   */
  delete<TData = unknown>(
    url: string,
    config?: Omit<HttpRequestConfig, 'url' | 'method' | 'body'>,
  ): Promise<HttpResponse<TData>>
}