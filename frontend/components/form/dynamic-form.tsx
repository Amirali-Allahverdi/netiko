"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { FormDefinition } from "@/lib/form/field-types"
import { FormField } from "./form-field"
import { RepeatableSection } from "./repeatable-section"
import type { FormValues } from "@/lib/form/field-types"

type DynamicFormProps = {
  definition: FormDefinition
  form: ReturnType<typeof import("react-hook-form").useForm<FormValues>>
  onSubmit: (values: FormValues) => void | Promise<void>
  isSubmitting?: boolean
}

export function DynamicForm({
  definition,
  form,
  onSubmit,
  isSubmitting,
}: DynamicFormProps) {
  const { handleSubmit, getValues, reset } = form

  const fields = definition.fields.filter((f) => !f.hidden)
  const hasRepeatable =
    (definition.repeatableSections?.length ?? 0) > 0

  const handleExport = () => {
    const values = getValues()
    const blob = new Blob([JSON.stringify(values, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${definition.id}-form-data.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-6"
      noValidate
    >
      <div className="flex flex-col gap-2">
        <h2 className="text-xl font-semibold">{definition.title}</h2>
        {definition.description && (
          <p className="text-sm text-muted-foreground">{definition.description}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={handleExport}>
          خروجی JSON
        </Button>
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map((field) => (
          <FormField
            key={field.id}
            field={field}
            form={form as never}
          />
        ))}
      </div>

      {hasRepeatable && (
        <div className="space-y-3">
          {definition.repeatableSections?.map((section) => (
            <RepeatableSection
              key={section.id}
              section={section}
              form={form as never}
            />
          ))}
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-end gap-3 pt-4 border-t border-border/50">
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            reset()
          }}
          disabled={isSubmitting}
        >
          بازنشانی
        </Button>
        <Button
          type="submit"
          variant="default"
          disabled={isSubmitting}
        >
          {isSubmitting ? "در حال ارسال..." : definition.submitLabel ?? "ارسال"}
        </Button>
      </div>
    </form>
  )
}

export type { DynamicFormProps }
