"use client"

import { Button } from "@/components/ui/button"
import { finishingRegisterCopy } from "@/features/auth/constants/finishing-register.copy"
import { useFinishingRegisterForm } from "../hooks/use-finishing-register-form"
import { AuthField } from "@/features/auth/components/auth-field"

interface FinishingRegisterFormProps {
  redirectTo?: string
}

export function FinishingRegisterForm({ redirectTo }: FinishingRegisterFormProps) {
  const { form, onSubmit, isSubmitting } = useFinishingRegisterForm({ redirectTo })
  const {
    register,
    formState: { errors },
  } = form

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex w-full max-w-md flex-col gap-4"
    >
      <AuthField
        label={finishingRegisterCopy.fields.first_name.label}
        placeholder={finishingRegisterCopy.fields.first_name.placeholder}
        autoComplete="given-name"
        registration={register("first_name")}
        error={errors.first_name?.message}
      />
      <AuthField
        label={finishingRegisterCopy.fields.last_name.label}
        placeholder={finishingRegisterCopy.fields.last_name.placeholder}
        autoComplete="family-name"
        registration={register("last_name")}
        error={errors.last_name?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="my-6 w-full">
        {isSubmitting ? finishingRegisterCopy.submitting : finishingRegisterCopy.submit}
      </Button>
    </form>
  )
}
