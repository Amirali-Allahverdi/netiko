"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/toast"
import { useUpdateCurrentUser } from "../api"
import { finishingRegisterCopy } from "@/features/auth/constants/finishing-register.copy"
import {
  finishingRegisterSchema,
  finishingRegisterDefaultValues,
  type FinishingRegisterFormValues,
} from "../schemas/finishing-register.schema"
import {
  applyFinishingRegisterFieldErrors,
  getFinishingRegisterErrorMessage,
} from "../lib/finishing-register-errors"
import { useUserStore } from "@/features/auth/lib/use-user-store"

interface UseFinishingRegisterFormOptions {
  redirectTo?: string
}

/**
 * Finishing-register form logic.
 *
 * Submits first_name / last_name to PUT /api/accounts/me/. On success the
 * updated user object is written into the existing current-user store (so the
 * dashboard and other authenticated areas reflect the change without a reload)
 * and the user is redirected to the dashboard. Failures are shown as field or
 * toasts errors and never trigger navigation.
 */
export function useFinishingRegisterForm({
  redirectTo = "/",
}: UseFinishingRegisterFormOptions = {}) {
  const router = useRouter()
  const { mutate, isPending } = useUpdateCurrentUser()
  const setUser = useUserStore((state) => state.setUser)

  const form = useForm<FinishingRegisterFormValues>({
    resolver: zodResolver(finishingRegisterSchema),
    defaultValues: finishingRegisterDefaultValues,
  })

  const onSubmit = form.handleSubmit((values) => {
    mutate(values, {
      onSuccess: (data) => {
        toast.add({ type: "success", title: finishingRegisterCopy.toast.successTitle })
        setUser(data)
        router.replace(redirectTo)
      },
      onError: (error) => {
        applyFinishingRegisterFieldErrors(form.setError, error)
        toast.add({
          type: "error",
          title: finishingRegisterCopy.toast.errorTitle,
          description: getFinishingRegisterErrorMessage(error),
        })
      },
    })
  })

  return {
    form,
    onSubmit,
    isSubmitting: isPending,
  }
}
