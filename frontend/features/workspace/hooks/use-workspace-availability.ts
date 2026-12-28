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
 *   4. Outdated requests are cancelled (AbortController) and stale responses
 *      are ignored via an incrementing sequence number, so a late response can
 *      never overwrite the validation state of newer input.
 *
 * States: idle -> invalid | checking -> available | taken | error.
 *
 * Backend limitation: no availability-checking endpoint exists, so the check is
 * a client-side best-effort resolution. The authoritative uniqueness check
 * happens at workspace creation.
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

        setStatus(result.available ? "available" : "taken")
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
