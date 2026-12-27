import type { Metadata } from "next"
import { AuthShell, LoginForm, loginCopy } from "@/features/auth"

export const metadata: Metadata = { title: loginCopy.metaTitle }

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ returnTo?: string }>
}) {
  const { returnTo } = await searchParams
  return (
    <AuthShell title={loginCopy.title} description={loginCopy.description}>
      <LoginForm redirectTo={returnTo || "/"} />
    </AuthShell>
  )
}
