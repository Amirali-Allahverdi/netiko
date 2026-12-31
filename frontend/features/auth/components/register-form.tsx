"use client"

import { Button } from "@/components/ui/button"
import { registerCopy } from "../constants/register.copy"
import { useRegisterForm } from "../hooks/use-register-form"
import { AuthField } from "./auth-field"
import Link from "next/link"

interface RegisterFormProps {
  redirectTo?: string
}

export function RegisterForm({ redirectTo }: RegisterFormProps) {
  const { form, onSubmit, isSubmitting } = useRegisterForm({ redirectTo })
  const {
    register,
    formState: { errors },
  } = form

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col items-center justify-center"
    >
      <AuthField
        placeholder={registerCopy.fields.username.placeholder}
        autoComplete="username"
        registration={register("username")}
        error={errors.username?.message}
      />
      <AuthField
        type="email"
        placeholder={registerCopy.fields.email.placeholder}
        autoComplete="email"
        registration={register("email")}
        error={errors.email?.message}
      />
      {/* <AuthField
        placeholder={registerCopy.fields.first_name.placeholder}
        autoComplete="given-name"
        registration={register("first_name")}
        error={errors.first_name?.message}
      />
      <AuthField
        placeholder={registerCopy.fields.last_name.placeholder}
        autoComplete="family-name"
        registration={register("last_name")}
        error={errors.last_name?.message}
      /> */}
      <AuthField
        type="password"
        placeholder={registerCopy.fields.password.placeholder}
        autoComplete="new-password"
        registration={register("password")}
        error={errors.password?.message}
      />
      <Button type="submit" disabled={isSubmitting} className="my-6 w-full">
        {isSubmitting ? registerCopy.submitting : registerCopy.submit}
      </Button>

      <p>
        حساب کاربری دارید ؟
        <Link href={"/login"} className="underline">
          وارد شوید
        </Link>
      </p>
    </form>
  )
}
