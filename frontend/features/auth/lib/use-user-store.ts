'use client'

import { create } from 'zustand'

import { apiRequest } from '@/lib/api/client/api-client'
import { CurrentUserResponseSchema } from '@/contracts'
import type { CurrentUserResponseDto } from '@/contracts'

export interface UserState {
  user: CurrentUserResponseDto | null
  isLoading: boolean
  error: string | null
  fetchUser: () => Promise<void>
  setUser: (user: CurrentUserResponseDto) => void
  clearUser: () => void
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  fetchUser: async () => {
    set({ isLoading: true, error: null })
    try {
      const user = await apiRequest('/api/accounts/me/', {
        method: 'GET',
        responseSchema: CurrentUserResponseSchema,
      })
      set({ user, isLoading: false, error: null })
    } catch (error) {
      set({
        user: null,
        isLoading: false,
        error: error instanceof Error ? error.message : 'خطایی در بارگیری کاربر رخ داد.',
      })
    }
  },

  setUser: (user) => set({ user, isLoading: false, error: null }),
  clearUser: () => set({ user: null, isLoading: false, error: null }),
}))
