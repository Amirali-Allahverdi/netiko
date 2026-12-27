import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { loginCopy } from "../constants/login.copy"
import { loginFieldNames, type LoginFormValues } from "../schemas/login.schema"

export function applyLoginServerErrors(
  setError: UseFormSetError<LoginFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) {
    setError("root.server", {
      type: "server",
      message:
        error instanceof Error ? getApiErrorMessage(error) : loginCopy.errors.unknown,
    })
    return
  }

  for (const field of loginFieldNames) {
    const message = error.fieldErrors?.[field]?.[0]
    if (message) setError(field, { type: "server", message })
  }

  setError("root.server", {
    type: "server",
    message: getApiErrorMessage(error),
  })
}
