"use client"

import * as React from "react"
import { Controller, FieldPath, UseFormReturn } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldContent,
} from "@/components/ui/field"
import type { FormFieldDefinition, FormValues } from "@/lib/form/field-types"

type FormFieldProps = {
  field: FormFieldDefinition
  form: UseFormReturn<FormValues>
}
export function FormField({ field, form }: FormFieldProps) {
  const { control, setValue } = form
  const fieldPath = field.name as FieldPath<FormValues>

  const error = form.formState.errors[field.name]

  return (
    <Field data-invalid={!!error}>
      <FieldLabel>
        {field.label}
        {field.required && <span className="text-destructive ml-0.5">*</span>}
      </FieldLabel>
      {field.description && (
        <FieldDescription>{field.description}</FieldDescription>
      )}
      <FieldContent>
        <Controller
          name={fieldPath}
          control={control}
          defaultValue={field.defaultValue ?? ""}
          render={({ field: controllerField }) => {
            const value =
              controllerField.value ?? field.defaultValue ?? ""
            const commonInputProps: Record<string, unknown> = {
              ...(controllerField as unknown as Record<string, unknown>),
              value,
              disabled: field.disabled,
              required: field.required,
              "aria-invalid": !!error || undefined,
              "aria-required": field.required || undefined,
            }

            switch (field.type) {
              case "text":
              case "password":
              case "email":
              case "number":
              case "date": {
                return (
                  <Input
                    type={
                      field.type === "number" ? "number" : field.type
                    }
                    placeholder={field.placeholder}
                    {...commonInputProps}
                  />
                )
              }
              case "textarea": {
                return (
                  <Textarea
                    placeholder={field.placeholder}
                    {...commonInputProps}
                  />
                )
              }
              case "select":
              case "radio": {
                const selectedOption = field.options?.find(
                  (o) => o.value === controllerField.value
                )
                return (
                  <Select
                    onValueChange={(value: string | null) => {
                      if (value) {
                        controllerField.onChange(value)
                        setValue(fieldPath, value)
                      }
                    }}
                    {...commonInputProps}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={field.placeholder}>
                        {controllerField.value
                          ? selectedOption?.label ??
                            String(controllerField.value)
                          : field.placeholder}
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {field.options?.map((option) => (
                        <SelectItem
                          key={String(option.value)}
                          value={option.value}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )
              }
              case "checkbox": {
                return (
                  <Checkbox
                    checked={!!controllerField.value}
                    onCheckedChange={(checked: boolean) => {
                      controllerField.onChange(checked)
                      setValue(fieldPath, checked)
                    }}
                    {...commonInputProps}
                  />
                )
              }
              case "switch": {
                return (
                  <Switch
                    checked={!!controllerField.value}
                    onCheckedChange={(checked: boolean) => {
                      controllerField.onChange(checked)
                      setValue(fieldPath, checked)
                    }}
                    {...commonInputProps}
                  />
                )
              }
              default: {
                return (
                  <Input
                    type="text"
                    placeholder={field.placeholder}
                    {...commonInputProps}
                  />
                )
              }
            }
          }}
        />
      </FieldContent>
      <FieldError errors={[error]} />
    </Field>
  )
}

export type { FormFieldProps }
