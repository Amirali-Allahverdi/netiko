"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { normalizeWorkspaceSlug } from "../lib/slug"
import { workspaceService } from "../api"

export type AvailabilityStatus = "idle" | "invalid" | "checking" | "available" | "taken" | "error"

interface UseWorkspaceAvailabilityProps {
  value: string
  debounceMs?: number
}

export interface UseWorkspaceAvailabilityReturn {
  status: AvailabilityStatus
  slug: string
  error: string | null
}

/**
 * Asynchronous workspace name availability validation.
 *
 * Lifecycle:
 *   1. User types a name -> local validation (empty / unnormalizable).
 *   2. Value is normalized with the same rules as the Django backend slugify.
 *   3. Debounced (default 300ms) before the availability request.
 *   4. Outdated responses are ignored via an incrementing sequence number, so a
 *      late response can never overwrite the validation state of newer input.
 *
 * States: idle -> invalid | checking -> taken | error.
 *
 * The frontend never fabricates `available`. Because no backend
 * availability-checking endpoint exists, `checkAvailability` can only confirm
 * a slug is `taken` (when it matches one of the caller's own workspaces); it
 * cannot confirm global availability. A non-conflicting result therefore
 * resolves to `idle` (no claim) rather than `available`. The authoritative
 * uniqueness check remains workspace creation (POST /api/workspaces/).
 */
export function useWorkspaceAvailability({
  value,
  debounceMs = 300,
}: UseWorkspaceAvailabilityProps): UseWorkspaceAvailabilityReturn {
  const [status, setStatus] = useState<AvailabilityStatus>("idle")
  const [slug, setSlug] = useState("")
  const [error, setError] = useState<string | null>(null)

  const seqRef = useRef(0)

  const debouncedValue = useDebouncedValue(value, debounceMs)

  const runCheck = useCallback(
    async (input: string, seq: number) => {
      const normalized = normalizeWorkspaceSlug(input)
      setSlug(normalized)

      if (!input.trim()) {
        setStatus("idle")
        setError(null)
        return
      }

      if (!normalized) {
        setStatus("invalid")
        setError("نام وارد شده قابل تبدیل به شناسه فضا کار نیست.")
        return
      }

      setStatus("checking")
      setError(null)

      try {
        const result = await workspaceService.checkAvailability(normalized)

        // Ignore stale responses from superseded input values.
        if (seq !== seqRef.current) return

        // Only a backend-confirmed conflict marks the name as taken. A
        // non-conflicting result is never fabricated as "available".
        setStatus(result.available === false ? "taken" : "idle")
      } catch (err) {
        if (seq !== seqRef.current) return

        setStatus("error")
        setError(
          err instanceof Error ? err.message : "خطایی در بررسی نام فضا کار رخ داد.",
        )
      }
    },
    [],
  )

  useEffect(() => {
    seqRef.current += 1
    const seq = seqRef.current

    void runCheck(debouncedValue, seq)
  }, [debouncedValue, runCheck])

  return { status, slug, error }
}
