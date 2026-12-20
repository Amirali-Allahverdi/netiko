import type { Metadata } from "next"
import { AuthShell, LoginForm, loginCopy } from "@/features/auth"

export const metadata: Metadata = { title: loginCopy.metaTitle }

export default function LoginPage() {
  return (
    <AuthShell title={loginCopy.title} description={loginCopy.description}>
      <LoginForm />
    </AuthShell>
  )
}
