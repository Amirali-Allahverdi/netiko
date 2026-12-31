"use client"

import { useId, useState } from "react"
import type { ComponentProps } from "react"
import type { UseFormRegisterReturn } from "react-hook-form"
import { Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field"

interface PasswordFieldProps
  extends Omit<ComponentProps<typeof Input>, "name" | "id" | "type"> {
  label: string
  registration: UseFormRegisterReturn
  error?: string
}

/**
 * Password input with an independent show/hide toggle for each instance.
 *
 * Visibility state is local only and never persisted. The password value is
 * never logged or exposed outside the form submission.
 */
export function PasswordField({
  label,
  registration,
  error,
  ...inputProps
}: PasswordFieldProps) {
  const id = useId()
  const errorId = `${id}-error`
  const [show, setShow] = useState(false)

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <FieldContent className="relative">
        <Input
          id={id}
          type={show ? "text" : "password"}
          autoComplete={inputProps.autoComplete}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...registration}
          {...inputProps}
          className="pr-10"
        />
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          aria-pressed={show}
          aria-label={show ? "پنهان کردن رمز عبور" : "نمایش رمز عبور"}
          aria-controls={id}
          className="absolute inset-y-0 right-0 mr-2 flex items-center text-muted-foreground hover:text-foreground focus-visible:outline-none"
        >
          {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
        </button>
      </FieldContent>
      <FieldError id={errorId} errors={[{ message: error }]} />
    </Field>
  )
}
