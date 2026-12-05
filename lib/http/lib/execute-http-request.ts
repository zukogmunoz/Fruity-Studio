import { HTTP_DEFAULT_TIMEOUT_MS } from '../constants'
import type { HttpRequestConfig, HttpResponse } from '../types'
import {
  buildUrl,
  createHttpStatusError,
  normalizeError,
  parseResponseBody,
} from '../utils'

/**
 * @file execute-http-request.ts
 * @description Executes a single HTTP request using `fetch` with timeout and abort support.
 */

/**
 * Dispatches an HTTP request via `fetch`, enforcing timeout via `AbortController`
 * and normalizing any network or HTTP status failure into an `AppError`.
 *
 * @template TData - Expected response data type.
 * @param {HttpRequestConfig} config - Request configuration.
 * @returns {Promise<HttpResponse<TData>>} Resolved HTTP response.
 */
export async function executeHttpRequest<TData = unknown>(
  config: HttpRequestConfig,
): Promise<HttpResponse<TData>> {
  const controller = new AbortController()
  const timeoutMs = config.timeoutMs ?? HTTP_DEFAULT_TIMEOUT_MS
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs)

  if (config.signal) {
    config.signal.addEventListener('abort', () => controller.abort(), {
      once: true,
    })
  }

  try {
    const finalUrl = buildUrl(config.url, config.params)
    const response = await fetch(finalUrl, {
      method: config.method,
      headers: config.headers,
      body: config.body !== undefined ? JSON.stringify(config.body) : undefined,
      signal: controller.signal,
    })

    const data = await parseResponseBody(response)

    if (!response.ok) {
      throw createHttpStatusError(response.status, data)
    }

    return {
      data: data as TData,
      status: response.status,
      headers: response.headers,
    }
  } catch (error) {
    throw normalizeError(error)
  } finally {
    clearTimeout(timeoutId)
  }
}
