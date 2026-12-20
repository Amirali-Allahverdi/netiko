import { z } from "zod"
import { loginCopy } from "../constants/login.copy"

export const loginSchema = z.object({
  username: z.string().min(1, loginCopy.errors.usernameRequired),
  password: z.string().min(1, loginCopy.errors.passwordRequired),
})

export type LoginFormValues = z.infer<typeof loginSchema>

export const loginDefaultValues: LoginFormValues = {
  username: "",
  password: "",
}

export const loginFieldNames = Object.keys(loginDefaultValues) as ReadonlyArray<
  keyof LoginFormValues
>
