'use client'

import { useEffect } from 'react'

import { useCurrentUser } from '@/features/auth/hooks/use-current-user'

export default function Page() {
  const { user, isLoading, error, fetchUser } = useCurrentUser()

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  return (
    <div className="flex min-h-svh p-6">
      <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
        <h1>سلام ، خوش اومدید به نیتکو</h1>
        {user && (
          <p className="text-muted-foreground">
            وارد سیستم به عنوان {user.full_name} ({user.username})
          </p>
        )}
        {isLoading && <p>در حال بارگیری اطلاعات کاربر...</p>}
        {error && <p className="text-destructive">{error}</p>}
      </div>
    </div>
  )
}
