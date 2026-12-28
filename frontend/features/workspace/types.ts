export type AvailabilityStatus = "idle" | "invalid" | "checking" | "available" | "taken" | "error"

export interface AvailabilityState {
  status: AvailabilityStatus
  slug: string
  error: string | null
}
