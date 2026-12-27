"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { useRegister } from "@/features/auth/api"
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

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: registerDefaultValues,
  })

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onSuccess: () => {
        toast.add({ type: "success", title: registerCopy.toast.successTitle })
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
