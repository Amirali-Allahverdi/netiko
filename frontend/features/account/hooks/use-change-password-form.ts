"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "@/components/ui/toast"
import { useChangePassword } from "../api"
import { changePasswordCopy } from "../constants/change-password.copy"
import {
  changePasswordSchema,
  changePasswordDefaultValues,
  type ChangePasswordFormValues,
} from "../schemas/change-password.schema"
import {
  applyChangePasswordFieldErrors,
  getChangePasswordErrorMessage,
} from "../lib/change-password-errors"

interface UseChangePasswordFormOptions {
  onSuccess?: () => void
}

/**
 * Change password form logic.
 *
 * Sends only `old_password` and `new_password` to the backend
 * (POST /api/accounts/change-password/). `confirm_new_password` is a
 * frontend-only field used for confirmation matching and is never transmitted.
 *
 * On success sensitive values are reset and a success toast is shown. On
 * failure the user stays on the form: backend field errors are mapped to their
 * corresponding inputs and a general error toast is shown. No navigation and
 * no sign-out is performed, because the backend does not invalidate existing
 * sessions or tokens on password change.
 */
export function useChangePasswordForm({
  onSuccess,
}: UseChangePasswordFormOptions = {}) {
  const { mutate, isPending } = useChangePassword()

  const form = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: changePasswordDefaultValues,
  })

  const onSubmit = form.handleSubmit((values) => {
    mutate(
      {
        old_password: values.old_password,
        new_password: values.new_password,
      },
      {
        onSuccess: () => {
          toast.add({
            type: "success",
            title: changePasswordCopy.toast.successTitle,
          })
          form.reset(changePasswordDefaultValues)
          onSuccess?.()
        },
        onError: (error) => {
          applyChangePasswordFieldErrors(form.setError, error)
          toast.add({
            type: "error",
            title: changePasswordCopy.toast.errorTitle,
            description: getChangePasswordErrorMessage(error),
          })
        },
      }
    )
  })

  return {
    form,
    onSubmit,
    isSubmitting: isPending,
  }
}
