"use client"

import { Button } from "@/components/ui/button"
import { workspaceCopy } from "../constants/workspace.copy"
import { useWorkspaceCreateForm } from "../hooks/use-workspace-create-form"
import { AuthField } from "@/features/auth/components/auth-field"

interface WorkspaceCreateFormProps {
  redirectTo?: string
}

export function WorkspaceCreateForm({ redirectTo }: WorkspaceCreateFormProps) {
  const {
    form,
    onSubmit,
    isSubmitting,
    canSubmit,
    status,
    slug,
    availabilityError,
  } = useWorkspaceCreateForm({ redirectTo })
  const {
    register,
    formState: { errors },
  } = form

  const nameError = errors.name?.message
  const availabilityMessage =
    availabilityError ??
    (() => {
      switch (status) {
        case "checking":
          return workspaceCopy.availability.checking
        case "available":
          return workspaceCopy.availability.available
        case "taken":
          return workspaceCopy.availability.taken
        case "error":
          return workspaceCopy.availability.error
        default:
          return null
      }
    })()

  const fieldError =
    status === "taken" || status === "error" || status === "invalid"
      ? availabilityMessage
      : nameError

  const isAvailable = status === "available"

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex w-full max-w-md flex-col gap-4"
    >
      <AuthField
        label={workspaceCopy.fields.name.label}
        placeholder={workspaceCopy.fields.name.placeholder}
        autoComplete="off"
        registration={register("name")}
        error={fieldError ?? undefined}
        data-availability={status}
      />
      {status === "checking" && (
        <p className="text-xs text-muted-foreground">
          {workspaceCopy.availability.checking}
        </p>
      )}
      {isAvailable && (
        <p className="text-xs text-muted-foreground">
          {workspaceCopy.availability.available}
        </p>
      )}
      {status === "taken" && (
        <p className="text-xs text-destructive">
          {workspaceCopy.availability.taken}
        </p>
      )}
      {status === "error" && (
        <p className="text-xs text-destructive">{availabilityMessage}</p>
      )}
      <Button
        type="submit"
        disabled={!canSubmit || isSubmitting}
        className="my-2 w-full"
        aria-label={slug ? `ایجاد فضای کار "${slug}"` : workspaceCopy.submit}
      >
        {isSubmitting ? workspaceCopy.submitting : workspaceCopy.submit}
      </Button>
    </form>
  )
}
