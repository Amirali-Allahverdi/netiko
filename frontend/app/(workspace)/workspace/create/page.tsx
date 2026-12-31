import type { Metadata } from "next"

import { AuthShell } from "@/features/auth/components/auth-shell"
import { WorkspaceCreateForm } from "@/features/workspace/components/workspace-create-form"
import { workspaceCopy } from "@/features/workspace/constants/workspace.copy"

export const metadata: Metadata = {
  title: workspaceCopy.metaTitle,
}

export default function WorkspaceCreatePage() {
  return (
    <AuthShell
      title={workspaceCopy.title}
      description={workspaceCopy.description}
    >
      <WorkspaceCreateForm redirectTo="/finishing-register" />
    </AuthShell>
  )
}
