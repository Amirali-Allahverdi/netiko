import { z } from "zod"
import { changePasswordCopy } from "../constants/change-password.copy"

export const changePasswordSchema = z
  .object({
    old_password: z.string().min(1, changePasswordCopy.errors.oldPasswordRequired),
    new_password: z
      .string()
      .min(8, changePasswordCopy.errors.passwordTooShort),
    confirm_new_password: z.string().min(1, changePasswordCopy.errors.confirmPasswordRequired),
  })
  .refine(
    (data) => data.new_password === data.confirm_new_password,
    {
      path: ["confirm_new_password"],
      message: changePasswordCopy.errors.passwordsDoNotMatch,
    }
  )

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>

export const changePasswordDefaultValues: ChangePasswordFormValues = {
  old_password: "",
  new_password: "",
  confirm_new_password: "",
}

export const changePasswordFieldNames = Object.keys(
  changePasswordDefaultValues
) as ReadonlyArray<keyof ChangePasswordFormValues>
