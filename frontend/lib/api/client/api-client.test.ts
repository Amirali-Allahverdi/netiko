import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { z } from 'zod'
import type { ZodType } from 'zod'
import type { ApiRequestOptions } from './api-client'

vi.mock('../../../features/auth/api/auth-service', () => ({
  authService: {
    refresh: vi.fn(),
  },
}))

import { apiRequest } from './api-client'
import { authService } from '../../../features/auth/api/auth-service'

const mockedRefresh = vi.mocked(authService.refresh)

const makeResponseSchema = (responseData?: unknown) =>
  ({
    safeParse: () => ({ success: true, data: responseData }),
  } as unknown as z.ZodType)

const makeOptions = (responseData?: unknown): ApiRequestOptions<ZodType> => ({
  responseSchema: makeResponseSchema(responseData) as unknown as ZodType,
})

const createFetchMock = (status: number, body: unknown = {}): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  })

describe('apiClient auto-refresh on 401', () => {
  const originalFetch = globalThis.fetch

  beforeEach(() => {
    mockedRefresh.mockReset()
    vi.restoreAllMocks()
    globalThis.fetch = originalFetch
  })

  afterEach(() => {
    globalThis.fetch = originalFetch
    vi.restoreAllMocks()
  })

  it('retries once after 401 and returns refreshed result', async () => {
    const firstResponse = createFetchMock(401, { detail: 'Expired' })
    const secondResponse = createFetchMock(200, { id: '1' })
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(firstResponse)
      .mockResolvedValueOnce(secondResponse)

    globalThis.fetch = fetchMock
    mockedRefresh.mockResolvedValue(undefined)

    const result = await apiRequest('/api/tasks/', makeOptions({ id: '1' }))

    expect(result).toEqual({ id: '1' })
    expect(mockedRefresh).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('throws original error when refresh also fails', async () => {
    const firstResponse = createFetchMock(401, { detail: 'Expired' })
    const fetchMock = vi.fn().mockResolvedValueOnce(firstResponse)

    globalThis.fetch = fetchMock
    mockedRefresh.mockRejectedValue(new Error('refresh failed'))

    await expect(apiRequest('/api/tasks/', makeOptions())).rejects.toThrow('refresh failed')
    expect(mockedRefresh).toHaveBeenCalledTimes(1)
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('does not refresh on non-401 errors', async () => {
    const response = createFetchMock(500, { detail: 'Server error' })
    const fetchMock = vi.fn().mockResolvedValueOnce(response)

    globalThis.fetch = fetchMock

    await expect(apiRequest('/api/tasks/', makeOptions())).rejects.toMatchObject({
      name: 'ApiError',
      status: 500,
      code: 'INTERNAL_SERVER_ERROR',
      message: 'سرور خطای داخلی رخ داد. لطفاً دوباره تلاش کنید.',
    })
    expect(mockedRefresh).not.toHaveBeenCalled()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('does not refresh when no 401', async () => {
    const response = createFetchMock(200, { ok: true })
    const fetchMock = vi.fn().mockResolvedValueOnce(response)

    globalThis.fetch = fetchMock

    const result = await apiRequest('/api/tasks/', makeOptions({ ok: true }))

    expect(result).toEqual({ ok: true })
    expect(mockedRefresh).not.toHaveBeenCalled()
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })
})
