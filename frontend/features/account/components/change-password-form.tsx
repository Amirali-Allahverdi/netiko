"use client"

import { Button } from "@/components/ui/button"
import { changePasswordCopy } from "@/features/account/constants/change-password.copy"
import { PasswordField } from "./password-field"
import { useChangePasswordForm } from "../hooks/use-change-password-form"

interface ChangePasswordFormProps {
  onSuccess?: () => void
}

/**
 * Change password form.
 *
 * Collects the current password, the new password, and a confirmation of the
 * new password. Only `old_password` and `new_password` are sent to the
 * backend; `confirm_new_password` is validated purely on the frontend.
 */
export function ChangePasswordForm({
  onSuccess,
}: ChangePasswordFormProps = {}) {
  const { form, onSubmit, isSubmitting } = useChangePasswordForm({ onSuccess })
  const {
    register,
    formState: { errors },
  } = form

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex w-full max-w-md flex-col gap-5"
    >
      <PasswordField
        label={changePasswordCopy.fields.old_password.label}
        placeholder={changePasswordCopy.fields.old_password.placeholder}
        autoComplete="current-password"
        registration={register("old_password")}
        error={errors.old_password?.message}
      />
      <PasswordField
        label={changePasswordCopy.fields.new_password.label}
        placeholder={changePasswordCopy.fields.new_password.placeholder}
        autoComplete="new-password"
        registration={register("new_password")}
        error={errors.new_password?.message}
      />
      <PasswordField
        label={changePasswordCopy.fields.confirm_new_password.label}
        placeholder={changePasswordCopy.fields.confirm_new_password.placeholder}
        autoComplete="new-password"
        registration={register("confirm_new_password")}
        error={errors.confirm_new_password?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="my-4 w-full">
        {isSubmitting
          ? changePasswordCopy.submitting
          : changePasswordCopy.submit}
      </Button>
    </form>
  )
}
