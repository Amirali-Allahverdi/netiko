import { useId, type ComponentProps } from "react"
import type { UseFormRegisterReturn } from "react-hook-form"
import { Input } from "@/components/ui/input"
import {
  Field,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field"

type AuthFieldProps = Omit<ComponentProps<typeof Input>, "name" | "id"> & {
  label?: string
  registration: UseFormRegisterReturn
  error?: string
}

export function AuthField({
  label,
  registration,
  error,
  ...inputProps
}: AuthFieldProps) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <Field data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <FieldContent>
        <Input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          {...registration}
          {...inputProps}
        />
      </FieldContent>
      <FieldError id={errorId} errors={[{ message: error }]} />
    </Field>
  )
}
