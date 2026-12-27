import { z } from "zod"
import { registerCopy } from "../constants/register.copy"

export const registerSchema = z.object({
  username: z.string().min(1, registerCopy.errors.usernameRequired),
  email: z.string().min(1, registerCopy.errors.emailRequired).email(registerCopy.errors.emailInvalid),
  first_name: z.string().max(150).optional(),
  last_name: z.string().max(150).optional(),
  password: z.string().min(1, registerCopy.errors.passwordRequired),
})

export type RegisterFormValues = z.infer<typeof registerSchema>

export const registerDefaultValues: RegisterFormValues = {
  username: "",
  email: "",
  first_name: "",
  last_name: "",
  password: "",
}

export const registerFieldNames = Object.keys(registerDefaultValues) as ReadonlyArray<
  keyof RegisterFormValues
>
