"use client"

import * as React from "react"
import { useFieldArray } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Plus, Trash2, ChevronUp, ChevronDown } from "lucide-react"
import type { FormValues } from "@/lib/form/field-types"
import type { RepeatableSectionDefinition } from "@/lib/form/field-types"
import { FormField } from "./form-field"

type RepeatableSectionProps = {
  section: RepeatableSectionDefinition
  form: ReturnType<typeof import("react-hook-form").useForm<FormValues>>
}

export type { RepeatableSectionProps }

export function RepeatableSection({
  section,
  form,
}: RepeatableSectionProps) {
  const { control } = form
  const {
    fields: arrayFields,
    append,
    remove,
    move,
  } = useFieldArray({
    control,
    name: section.name as never,
  })

  const isEmpty = arrayFields.length === 0

  return (
    <div className="space-y-3 border border-border rounded-2xl p-4 bg-muted/30">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium">{section.label}</h3>
        {arrayFields.length > 0 && (
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              append({} as never, { shouldFocus: false })
            }
            disabled={
              section.maxItems !== undefined &&
              arrayFields.length >= section.maxItems
            }
          >
            <Plus className="mr-1.5 size-4" />
            {section.addButtonLabel ?? "افزودن مورد"}
          </Button>
        )}
      </div>

      {arrayFields.map((item, index) => {
        const isLast = index === arrayFields.length - 1
        const canRemove =
          arrayFields.length > (section.minItems ?? 1) ||
          arrayFields.length > 1

        return (
          <div
            key={item.id}
            className={cn(
              "flex flex-col gap-3 border-b border-border/50 pb-3 last:border-0",
              isEmpty && "animate-in fade-in slide-in-from-bottom-2 duration-300"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                مورد {index + 1}
              </span>
              {canRemove && (
                <Button
                  variant="destructive"
                  size="icon-xs"
                  onClick={() => remove(index)}
                  aria-label="حذف مورد"
                >
                  <Trash2 className="size-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.fields.map((field) => (
                <FormField
                  key={field.id}
                  field={{
                    ...field,
                    name: `${section.name}.${index}.${field.name}`,
                  }}
                  form={form as never}
                />
              ))}
            </div>

            {!isLast && (
              <div className="flex gap-2">
                {index > 0 && (
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => move(index, index - 1)}
                    aria-label="janja पद"
                  >
                    <ChevronUp className="size-4" />
                  </Button>
                )}
                {!isLast && (
                  <Button
                    variant="outline"
                    size="icon-sm"
                    onClick={() => move(index, index + 1)}
                    aria-label="MB"
                  >
                    <ChevronDown className="size-4" />
                  </Button>
                )}
              </div>
            )}
          </div>
        )
      })}

      {isEmpty && section.minItems && section.minItems > 0 && (
        <div className="text-xs text-muted-foreground text-center py-2">
          حداقل {section.minItems} مورد الزامی است
        </div>
      )}
    </div>
  )
}
