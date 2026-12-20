"use client"

import { Button } from "@/components/ui/button"
import { loginCopy } from "../constants/login.copy"
import { useLoginForm } from "../hooks/use-login-form"
import { AuthField } from "./auth-field"

interface LoginFormProps {
  redirectTo?: string
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const { form, onSubmit, isSubmitting } = useLoginForm({ redirectTo })
  const {
    register,
    formState: { errors },
  } = form

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <AuthField
        label={loginCopy.fields.username.label}
        placeholder={loginCopy.fields.username.placeholder}
        autoComplete="username"
        registration={register("username")}
        error={errors.username?.message}
      />
      <AuthField
        type="password"
        label={loginCopy.fields.password.label}
        placeholder={loginCopy.fields.password.placeholder}
        autoComplete="current-password"
        registration={register("password")}
        error={errors.password?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? loginCopy.submitting : loginCopy.submit}
      </Button>
    </form>
  )
}
