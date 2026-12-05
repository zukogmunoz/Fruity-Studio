import { HTTP_DEFAULT_HEADERS } from '../constants'
import type { HttpMiddleware } from '../types'

/**
 * Middleware that injects default headers (e.g., `Content-Type`, `Accept`)
 * without overriding request-specific headers.
 *
 * @type {HttpMiddleware}
 */
export const defaultHeadersMiddleware: HttpMiddleware = (config, next) => {
  return next({
    ...config,
    headers: {
      ...HTTP_DEFAULT_HEADERS,
      ...config.headers,
    },
  })
}

/**
 * Development-only logging middleware that reports method, URL, status, and duration.
 *
 * In non-`development` environments it passes the config through untouched.
 * Logs `console.info` on success and `console.warn` on failure, rethrowing the error.
 *
 * @type {HttpMiddleware}
 */
export const devLoggingMiddleware: HttpMiddleware = async (config, next) => {
  if (process.env.NODE_ENV !== 'development') {
    return next(config)
  }

  const startedAt = performance.now()
  try {
    const response = await next(config)
    const elapsedMs = Math.round(performance.now() - startedAt)
    console.info(`[HTTP] ${config.method} ${config.url} -> ${response.status} (${elapsedMs}ms)`)
    return response
  } catch (error) {
    const elapsedMs = Math.round(performance.now() - startedAt)
    console.warn(`[HTTP] ${config.method} ${config.url} FAILED (${elapsedMs}ms)`, error)
    throw error
  }
}
