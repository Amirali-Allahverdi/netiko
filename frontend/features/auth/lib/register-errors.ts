import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { registerCopy } from "../constants/register.copy"
import { registerFieldNames, type RegisterFormValues } from "../schemas/register.schema"

export function getRegisterErrorMessage(error: unknown): string {
  return isApiError(error)
    ? getApiErrorMessage(error)
    : registerCopy.errors.unknown
}

export function applyRegisterFieldErrors(
  setError: UseFormSetError<RegisterFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) return

  for (const field of registerFieldNames) {
    const message = error.fieldErrors?.[field]?.[0]
    if (message) setError(field, { type: "server", message })
  }
}
