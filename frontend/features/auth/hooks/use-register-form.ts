"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { useLogin, useRegister } from "@/features/auth/api"
import { registerCopy } from "../constants/register.copy"
import {
  registerSchema,
  registerDefaultValues,
  type RegisterFormValues,
} from "../schemas/register.schema"
import {
  applyRegisterFieldErrors,
  getRegisterErrorMessage,
} from "../lib/register-errors"

interface UseRegisterFormOptions {
  redirectTo?: string
}

export function useRegisterForm({ redirectTo = "/" }: UseRegisterFormOptions = {}) {
  const router = useRouter()
  const { mutate, isPending, isSuccess } = useRegister()
  const { mutateAsync: login } = useLogin()

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValues,
  })

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onSuccess: async () => {
        toast.add({ type: "success", title: registerCopy.toast.successTitle })

        // Registration does not establish a session (the register endpoint is
        // AllowAny and returns no tokens). Auto-login with the supplied
        // credentials so the user is authenticated for the workspace creation
        // onboarding step they are redirected to next. Reuses the existing
        // login/token-management behaviour (auth cookies are set server-side).
        try {
          await login({
            username: values.username,
            password: values.password,
          })
        } catch {
          // Session establishment failed. The redirect target is auth-guarded,
          // so the proxy will send the user to /login with returnTo and the
          // login flow will bring them back to workspace creation.
        }

        router.replace(redirectTo)
      },
      onError: (error) => {
        applyRegisterFieldErrors(form.setError, error)
        toast.add({
          type: "error",
          title: registerCopy.toast.errorTitle,
          description: getRegisterErrorMessage(error),
        })
      },
    })
  })

  return {
    form,
    onSubmit,
    isSubmitting: isPending || isSuccess,
  }
}
