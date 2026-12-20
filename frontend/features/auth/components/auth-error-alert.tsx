export function AuthErrorAlert({ message }: { message: string }) {
  return (
    <div
      role="alert"
      className="rounded-xl border border-destructive bg-destructive/10 p-4 text-sm text-destructive"
    >
      {message}
    </div>
  )
}
