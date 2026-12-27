import "client-only"

import { z } from "zod"
import { executeApiRequest, type ApiMethod } from "../core/execute-request"
import { ApiError, isApiError } from "../core/api-error"
import { buildQueryString, parseQueryParams } from "../core/query-string"
import { authService } from "../../../features/auth/api/auth-service"

export interface ApiRequestConfig {
  method?: ApiMethod
  query?: object
  querySchema?: z.ZodType
  body?: unknown
  requestSchema?: z.ZodType
  headers?: HeadersInit
  signal?: AbortSignal
  timeoutMs?: number
}

export type ApiRequestOptions<TSchema extends z.ZodType> = ApiRequestConfig & {
  responseSchema: TSchema
}

function toProxyUrl(path: string, query?: object): string {
  if (!path.startsWith("/api/")) {
    throw ApiError.configuration(
      `مسیر API بک‌اند باید با "/api/" شروع شود. دریافت شد: ${path}`,
    )
  }

  if (path.includes("..") || path.includes("://") || path.includes("\\")) {
    throw ApiError.configuration("مسیر API بک‌اند نامعتبر است.")
  }

  return `/api/backend${path}${buildQueryString(query)}`
}

async function runRequest<TSchema extends z.ZodType>(
  url: string,
  requestOptions: Parameters<typeof executeApiRequest<TSchema>>[1]
): Promise<z.output<TSchema>> {
  const result = await executeApiRequest(url, requestOptions)
  return result.data
}

/**
 * Browser-side API client. Requests go through the same-origin Next.js BFF;
 * JWT cookies never need to be exposed to JavaScript.
 *
 * On a 401 response, the access token is refreshed via the auth refresh
 * endpoint and the request is retried once. If the refresh also fails, the
 * original error is propagated so the caller can treat the session as expired.
 */
export async function apiRequest<TSchema extends z.ZodType>(
  path: string,
  options: ApiRequestOptions<TSchema>
): Promise<z.output<TSchema>> {
  const { query, querySchema, ...requestOptions } = options
  const validatedQuery = parseQueryParams(query, querySchema)
  const url = toProxyUrl(path, validatedQuery)

  try {
    return await runRequest(url, requestOptions)
  } catch (error) {
    if (isApiError(error) && error.status === 401) {
      try {
        await authService.refresh()
      } catch {
        if (typeof window !== "undefined") {
          const returnTo = window.location.pathname + window.location.search
          window.location.href = `/login?returnTo=${encodeURIComponent(returnTo)}`
        }
        throw error
      }
      return await runRequest(url, requestOptions)
    }
    throw error
  }
}

/** Returns HTTP metadata when a caller needs status or request-id information. */
export async function apiRequestWithMeta<TSchema extends z.ZodType>(
  path: string,
  options: ApiRequestOptions<TSchema>
) {
  const { query, querySchema, ...requestOptions } = options
  const validatedQuery = parseQueryParams(query, querySchema)
  return executeApiRequest(toProxyUrl(path, validatedQuery), requestOptions)
}

/** For endpoints that return 204 No Content, such as DELETE endpoints. */
export async function apiRequestVoid(
  path: string,
  options: ApiRequestConfig = {}
): Promise<void> {
  const { query, querySchema, ...requestOptions } = options
  const validatedQuery = parseQueryParams(query, querySchema)
  await executeApiRequest(toProxyUrl(path, validatedQuery), {
    ...requestOptions,
    responseSchema: z.unknown(),
  })
}

export async function requestNextApi<TSchema extends z.ZodType>(
  path: string,
  options: ApiRequestOptions<TSchema>
): Promise<z.output<TSchema>> {
  if (!path.startsWith("/api/") || path.startsWith("/api/backend/")) {
    throw ApiError.configuration("مسیر داخلی Next.js نامعتبر است.")
  }

  const { query, querySchema, ...requestOptions } = options
  const validatedQuery = parseQueryParams(query, querySchema)
  const result = await executeApiRequest(
    `${path}${buildQueryString(validatedQuery)}`,
    requestOptions
  )
  return result.data
}
