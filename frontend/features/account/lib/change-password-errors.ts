import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { changePasswordCopy } from "../constants/change-password.copy"
import {
  changePasswordFieldNames,
  type ChangePasswordFormValues,
} from "../schemas/change-password.schema"

export function getChangePasswordErrorMessage(error: unknown): string {
  return isApiError(error)
    ? getApiErrorMessage(error)
    : changePasswordCopy.errors.unknown
}

export function applyChangePasswordFieldErrors(
  setError: UseFormSetError<ChangePasswordFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) return

  for (const field of changePasswordFieldNames) {
    const message = error.fieldErrors?.[field]?.[0]
    if (message) setError(field, { type: "server", message })
  }
}
