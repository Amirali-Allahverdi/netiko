import type { ReactNode } from "react"

interface AuthShellProps {
  title: string
  description: string
  children: ReactNode
}

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <main className="absolute top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 p-6 md:p-12">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-4xl bg-card p-6">
        <header className="flex flex-col items-center gap-2">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </header>
        {children}
      </div>
    </main>
  )
}
