import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { finishingRegisterCopy } from "@/features/auth/constants/finishing-register.copy"
import {
  finishingRegisterFieldNames,
  type FinishingRegisterFormValues,
} from "../schemas/finishing-register.schema"

export function getFinishingRegisterErrorMessage(error: unknown): string {
  return isApiError(error)
    ? getApiErrorMessage(error)
    : finishingRegisterCopy.errors.unknown
}

export function applyFinishingRegisterFieldErrors(
  setError: UseFormSetError<FinishingRegisterFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) return

  for (const field of finishingRegisterFieldNames) {
    const message = error.fieldErrors?.[field]?.[0]
    if (message) setError(field, { type: "server", message })
  }
}
