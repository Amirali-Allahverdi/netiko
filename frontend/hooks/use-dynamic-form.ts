"use client"

import { useCallback, useState } from "react"
import { useForm, UseFormReturn } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import type { FormDefinition, FormValues } from "@/lib/form/field-types"
import { buildFormSchema } from "@/lib/form/schema-builder"

export interface UseDynamicFormOptions {
  definition: FormDefinition
  onSubmit?: (values: FormValues) => void | Promise<void>
  defaultValues?: Partial<FormValues>
}

export function useDynamicForm({
  definition,
  onSubmit,
  defaultValues,
}: UseDynamicFormOptions) {
  const schema = buildFormSchema(definition)

  const baseDefaultValues: FormValues = {}
  for (const field of definition.fields) {
    if (field.hidden) continue
    baseDefaultValues[field.name] = field.defaultValue ?? ""
  }
  for (const section of definition.repeatableSections || []) {
    baseDefaultValues[section.name] = []
  }

  const form = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema as any),
    defaultValues: { ...baseDefaultValues, ...defaultValues },
    mode: "onChange",
  })

  const [repeatableData, setRepeatableData] = useState<Record<string, unknown[]>>(
    Object.fromEntries(
      (definition.repeatableSections || []).map((s) => [s.name, []])
    )
  )

  const addRepeatableRow = useCallback(
    (sectionName: string, rowData: Record<string, unknown> = {}) => {
      setRepeatableData((prev) => {
        const current = prev[sectionName] ?? []
        return { ...prev, [sectionName]: [...current, rowData] }
      })
    },
    []
  )

  const removeRepeatableRow = useCallback(
    (sectionName: string, index: number) => {
      setRepeatableData((prev) => {
        const current = prev[sectionName] ?? []
        if (current.length <= 1) return prev
        return {
          ...prev,
          [sectionName]: current.filter((_, i) => i !== index),
        }
      })
    },
    []
  )

  const moveRepeatableRow = useCallback(
    (sectionName: string, fromIndex: number, toIndex: number) => {
      setRepeatableData((prev) => {
        const current = [...(prev[sectionName] ?? [])]
        const [removed] = current.splice(fromIndex, 1)
        current.splice(toIndex, 0, removed)
        return { ...prev, [sectionName]: current }
      })
    },
    []
  )

  const handleSubmit = form.handleSubmit(async (values) => {
    if (onSubmit) await onSubmit(values)
  })

  return {
    form,
    repeatableData,
    addRepeatableRow,
    removeRepeatableRow,
    moveRepeatableRow,
    handleSubmit,
    isSubmitting: form.formState.isSubmitting,
    errors: form.formState.errors,
  }
}

export type { UseFormReturn }
