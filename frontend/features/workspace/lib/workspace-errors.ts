import type { UseFormSetError } from "react-hook-form"
import { isApiError, getApiErrorMessage } from "@/lib/api"
import { workspaceCopy } from "../constants/workspace.copy"
import type { WorkspaceFormValues } from "../schemas/workspace.schema"

export function getWorkspaceErrorMessage(error: unknown): string {
  return isApiError(error) ? getApiErrorMessage(error) : workspaceCopy.errors.unknown
}

/**
 * Applies backend field errors to the workspace form. The backend reports
 * slug uniqueness conflicts under the ``slug`` key (read-only, generated
 * server-side from the name), so it is mapped onto the ``name`` field so the
 * user sees it next to the input they actually edited.
 */
export function applyWorkspaceFieldErrors(
  setError: UseFormSetError<WorkspaceFormValues>,
  error: unknown
): void {
  if (!isApiError(error)) return

  const slugMessage = error.fieldErrors?.slug?.[0]
  if (slugMessage) {
    setError("name", { type: "server", message: slugMessage })
    return
  }

  const nameMessage = error.fieldErrors?.name?.[0]
  if (nameMessage) {
    setError("name", { type: "server", message: nameMessage })
  }
}
