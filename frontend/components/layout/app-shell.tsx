"use client"

import type { ReactNode } from "react"

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

import { AppSidebar } from "./app-sidebar"

type AppShellProps = {
  children: ReactNode
  teams?: readonly {
    id: string
    name: string
  }[]
}

export function AppShell({ children, teams = [] }: AppShellProps) {
  return (
    <SidebarProvider dir="rtl" className="min-h-svh">
      <AppSidebar teams={teams} />

      <SidebarInset className="min-w-0">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-xl">
          <SidebarTrigger className="size-9" />

          <div className="h-5 w-px bg-border" />

          <span className="text-sm font-medium text-muted-foreground">
            نتیکو
          </span>
        </header>

        <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}
