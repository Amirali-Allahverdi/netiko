import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/components/auth-shell"
import { FinishingRegisterForm } from "@/features/account/components/finishing-register-form"
import { finishingRegisterCopy } from "@/features/auth/constants/finishing-register.copy"

export const metadata: Metadata = { title: finishingRegisterCopy.metaTitle }

export default function FinishingRegisterPage() {
  return (
    <AuthShell
      title={finishingRegisterCopy.title}
      description={finishingRegisterCopy.description}
    >
      <FinishingRegisterForm />
    </AuthShell>
  )
}
