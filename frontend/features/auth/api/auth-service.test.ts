import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import type { ObtainTokenRequestDto, RegisterAccountRequestDto } from '@/contracts'

const mockRequestNextApi = vi.fn()
const mockApiRequest = vi.fn()

vi.mock('@/lib/api/client/api-client', () => ({
  requestNextApi: (...args: unknown[]) => mockRequestNextApi(...args),
  apiRequest: (...args: unknown[]) => mockApiRequest(...args),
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

  describe('register', () => {
    it('calls apiRequest with register endpoint and payload', async () => {
      const payload: RegisterAccountRequestDto = {
        username: 'newuser',
        email: 'new@example.com',
        password: 'StrongPass123',
      }
      mockApiRequest.mockResolvedValue({
        id: '1',
        username: 'newuser',
        email: 'new@example.com',
        first_name: '',
        last_name: '',
      })

      await authService.register(payload)

      expect(mockApiRequest).toHaveBeenCalledWith('/api/accounts/register/', {
        method: 'POST',
        body: payload,
        requestSchema: expect.any(Object),
        responseSchema: expect.any(Object),
      })
    })

    it('returns the registered user', async () => {
      const registered = {
        id: '1',
        username: 'newuser',
        email: 'new@example.com',
        first_name: '',
        last_name: '',
      }
      mockApiRequest.mockResolvedValue(registered)

      const result = await authService.register({ username: 'newuser', password: 'StrongPass123' })

      expect(result).toEqual(registered)
    })

    it('throws when register request fails', async () => {
      mockApiRequest.mockRejectedValue(new Error('register failed'))

      await expect(authService.register({ username: 'u', password: 'p' })).rejects.toThrow('register failed')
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
