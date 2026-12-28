import type { Metadata } from "next"
import { AuthShell, RegisterForm, registerCopy } from "@/features/auth"

export const metadata: Metadata = { title: registerCopy.metaTitle }

export default function RegisterPage() {
  return (
    <AuthShell title={registerCopy.title} description={registerCopy.description}>
      <RegisterForm redirectTo="/workspace/create" />
    </AuthShell>
  )
}
