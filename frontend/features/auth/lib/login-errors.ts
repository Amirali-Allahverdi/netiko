import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { loginCopy } from "../constants/login.copy"
import { loginFieldNames, type LoginFormValues } from "../schemas/login.schema"

export function getLoginErrorMessage(error: unknown): string {
  return isApiError(error)
    ? getApiErrorMessage(error)
    : loginCopy.errors.unknown
}

export function applyLoginFieldErrors(
  setError: UseFormSetError<LoginFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) return

  for (const field of loginFieldNames) {
    const message = error.fieldErrors?.[field]?.[0]
    if (message) setError(field, { type: "server", message })
  }
}
