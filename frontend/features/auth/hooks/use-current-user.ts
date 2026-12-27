'use client'

import { useUserStore } from '@/features/auth/lib/use-user-store'

export function useCurrentUser() {
  const user = useUserStore((state) => state.user)
  const isLoading = useUserStore((state) => state.isLoading)
  const error = useUserStore((state) => state.error)
  const fetchUser = useUserStore((state) => state.fetchUser)

  return { user, isLoading, error, fetchUser }
}
