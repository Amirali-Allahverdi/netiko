"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { useCreateWorkspace } from "../api"
import { workspaceCopy } from "../constants/workspace.copy"
import {
  workspaceSchema,
  workspaceDefaultValues,
  type WorkspaceFormValues,
} from "../schemas/workspace.schema"
import { applyWorkspaceFieldErrors, getWorkspaceErrorMessage } from "../lib/workspace-errors"
import {
  useWorkspaceAvailability,
  type AvailabilityStatus,
} from "./use-workspace-availability"

interface UseWorkspaceCreateFormOptions {
  redirectTo?: string
}

export interface UseWorkspaceCreateFormReturn {
  status: AvailabilityStatus
  slug: string
  availabilityError: string | null
  canSubmit: boolean
  isSubmitting: boolean
}

/**
 * Workspace creation form.
 *
 * Combines synchronous Zod field validation with asynchronous workspace name
 * availability validation and the backend creation mutation.
 */
export function useWorkspaceCreateForm({
  redirectTo = "/",
}: UseWorkspaceCreateFormOptions = {}) {
  const router = useRouter()
  const { mutate, isPending } = useCreateWorkspace()

  const form = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: workspaceDefaultValues,
  })

  const name = form.watch("name")

  const { status, slug, error: availabilityError } = useWorkspaceAvailability({
    value: name,
  })

  const {
    formState: { isValid },
  } = form

  const canSubmit =
    isValid && !isPending && status !== "taken" && status !== "error" && status !== "invalid"

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onSuccess: () => {
        toast.add({ type: "success", title: workspaceCopy.toast.successTitle })
        router.replace(redirectTo)
      },
      onError: (error) => {
        applyWorkspaceFieldErrors(form.setError, error)
        toast.add({
          type: "error",
          title: workspaceCopy.toast.errorTitle,
          description: getWorkspaceErrorMessage(error),
        })
      },
    })
  })

  return {
    form,
    onSubmit,
    isSubmitting: isPending,
    status,
    slug,
    availabilityError,
    canSubmit,
  }
}
