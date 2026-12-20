import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { ObtainTokenRequestDto } from '@/contracts'

const mockRequestNextApi = vi.fn()

vi.mock('@/lib/api/client/api-client', () => ({
  requestNextApi: (...args: unknown[]) => mockRequestNextApi(...args),
}))

import { authService } from './auth-service'

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('login', () => {
    it('calls requestNextApi with login endpoint and payload', async () => {
      const payload: ObtainTokenRequestDto = { username: 'user', password: 'pass' }
      mockRequestNextApi.mockResolvedValue({ user: { id: '1', username: 'user' } })

      await authService.login(payload)

      expect(mockRequestNextApi).toHaveBeenCalledWith('/api/auth/login', {
        method: 'POST',
        body: payload,
        requestSchema: expect.any(Object),
        responseSchema: expect.any(Object),
      })
    })
  })

  describe('refresh', () => {
    it('calls requestNextApi with refresh endpoint', async () => {
      mockRequestNextApi.mockResolvedValue({ ok: true })

      await authService.refresh()

      expect(mockRequestNextApi).toHaveBeenCalledWith('/api/auth/refresh', {
        method: 'POST',
        responseSchema: expect.any(Object),
      })
    })

    it('throws when refresh request fails', async () => {
      mockRequestNextApi.mockRejectedValue(new Error('refresh failed'))

      await expect(authService.refresh()).rejects.toThrow('refresh failed')
    })
  })

  describe('logout', () => {
    it('calls requestNextApi with logout endpoint', async () => {
      mockRequestNextApi.mockResolvedValue({ ok: true })

      await authService.logout()

      expect(mockRequestNextApi).toHaveBeenCalledWith('/api/auth/logout', {
        method: 'POST',
        responseSchema: expect.any(Object),
      })
    })
  })
})
