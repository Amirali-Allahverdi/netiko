import { cookies } from "next/headers"
import type { ReactNode } from "react"

import { AppSidebar } from "@/components/layout/app-sidebar"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default async function LoginLayout({
  children,
}: {
  children: ReactNode
}) {
  return <div className="flex-1 p-4">{children}</div>
}
