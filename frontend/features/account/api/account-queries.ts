"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { accountService } from "./account-service"
import { queryKeys } from "@/lib/query/query-keys"
import type {
  ChangePasswordRequestDto,
  CurrentUserResponseDto,
  DetailMessageResponseDto,
  UpdateCurrentUserRequestDto,
} from "@/contracts"

/**
 * Account update mutation.
 *
 * Executes PUT /api/accounts/me/ and invalidates the current-user query cache
 * on success so any consumer of the `accounts/me` key stays consistent.
 */
export function useUpdateCurrentUser() {
  const queryClient = useQueryClient()

  return useMutation<
    CurrentUserResponseDto,
    Error,
    UpdateCurrentUserRequestDto
  >({
    mutationKey: [...queryKeys.accounts.all, "update-me"],
    mutationFn: accountService.updateCurrentUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.accounts.me() })
    },
  })
}

/**
 * Change password mutation.
 *
 * Executes POST /api/accounts/change-password/. The backend does not invalidate
 * existing sessions/tokens on password change, so no sign-out or cache
 * invalidation is required here.
 */
export function useChangePassword() {
  return useMutation<
    DetailMessageResponseDto,
    Error,
    ChangePasswordRequestDto
  >({
    mutationKey: [...queryKeys.accounts.all, "change-password"],
    mutationFn: accountService.changePassword,
  })
}
