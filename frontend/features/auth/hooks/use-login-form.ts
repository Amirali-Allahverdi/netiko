"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { useLogin } from "@/lib/api/auth/auth-queries"
import { loginCopy } from "../constants/login.copy"
import {
  loginSchema,
  loginDefaultValues,
  type LoginFormValues,
} from "../schemas/login.schema"
import {
  applyLoginFieldErrors,
  getLoginErrorMessage,
} from "../lib/login-errors"

interface UseLoginFormOptions {
  redirectTo?: string
}

export function useLoginForm({ redirectTo = "/" }: UseLoginFormOptions = {}) {
  const router = useRouter()
  const { mutate, isPending, isSuccess } = useLogin()

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: loginDefaultValues,
  })

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onSuccess: () => {
        toast.add({ type: "success", title: loginCopy.toast.successTitle })
        router.replace(redirectTo)
      },
      onError: (error) => {
        applyLoginFieldErrors(form.setError, error)
        toast.add({
          type: "error",
          title: loginCopy.toast.errorTitle,
          description: getLoginErrorMessage(error),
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
