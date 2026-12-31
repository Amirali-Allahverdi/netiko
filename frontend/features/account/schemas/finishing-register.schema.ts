import { z } from "zod"
import { finishingRegisterCopy } from "@/features/auth/constants/finishing-register.copy"

/**
 * Finishing-register form schema.
 *
 * Collects first_name and last_name after workspace creation. Both fields are
 * required on the frontend for immediate feedback. The backend enforces the
 * same max-length (150) and treats omitted writable fields as preserved, so
 * only the two names are sent to PUT /api/accounts/me/.
 */
export const finishingRegisterSchema = z.object({
  first_name: z
    .string()
    .min(1, finishingRegisterCopy.errors.firstNameRequired)
    .max(150),
  last_name: z
    .string()
    .min(1, finishingRegisterCopy.errors.lastNameRequired)
    .max(150),
})

export type FinishingRegisterFormValues = z.infer<typeof finishingRegisterSchema>

export const finishingRegisterDefaultValues: FinishingRegisterFormValues = {
  first_name: "",
  last_name: "",
}

export const finishingRegisterFieldNames = Object.keys(
  finishingRegisterDefaultValues
) as ReadonlyArray<keyof FinishingRegisterFormValues>
