import { z, type ZodSchema, type ZodTypeAny } from "zod"
import type { FormFieldDefinition, FormDefinition, FormValues } from "./field-types"

function fieldSchema(field: FormFieldDefinition): ZodTypeAny {
  const required = field.required ?? false

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let schema: any

  switch (field.type) {
    case "email":
      schema = z
        .string()
        .min(1, { message: `${field.label} الزامی است` })
        .email("فرمت ایمیل نامعتبر است")
      break
    case "number": {
      schema = z
        .coerce
        .number()
        .refine(
          (val) => !isNaN(val),
          { message: "مقدار عددی معتبر وارد کنید" }
        )
        .refine(
          (val) => field.min === undefined || val >= field.min,
          { message: `حداقل مقدار مجاز ${field.min} است` }
        )
        .refine(
          (val) => field.max === undefined || val <= field.max,
          { message: `حداکثر مقدار مجاز ${field.max} است` }
        )
      break
    }
    case "select":
    case "radio":
      schema = z
        .string()
        .min(1, { message: `لطفاً ${field.label} را انتخاب کنید` })
        .refine(
          (val) => field.options?.some((o) => o.value === val) ?? false,
          { message: "انتخاب نامعتبر است" }
        )
      break
    case "date":
      schema = z
        .string()
        .min(1, { message: `${field.label} الزامی است` })
        .regex(/^\d{4}-\d{2}-\d{2}$/, "فرمت تاریخ نامعتبر است (YYYY-MM-DD)")
      break
    case "checkbox":
    case "switch":
      schema = z.boolean()
      break
    case "textarea":
    case "text":
    default:
      schema = z.string()
      if (field.required) {
        schema = schema.min(1, { message: `${field.label} الزامی است` })
      }
      if (field.minLength) {
        schema = schema.min(field.minLength, {
          message: `حداقل ${field.minLength} کاراکتر`,
        })
      }
      if (field.maxLength) {
        schema = schema.max(field.maxLength, {
          message: `حداکثر ${field.maxLength} کاراکتر`,
        })
      }
      if (field.pattern) {
        schema = schema.regex(new RegExp(field.pattern), {
          message: "فرمت وارد شده نامعتبر است",
        })
      }
      break
  }

  if (!required) {
    schema = schema.optional().or(z.literal(""))
  }

  return schema
}

export function buildFormSchema(definition: FormDefinition): ZodSchema<FormValues> {
  const shape: Record<string, ZodTypeAny> = {}

  for (const field of definition.fields) {
    if (field.hidden) continue
    shape[field.name] = fieldSchema(field)
  }

  for (const section of definition.repeatableSections || []) {
    const itemShape: Record<string, ZodTypeAny> = {}
    for (const field of section.fields) {
      if (field.hidden) continue
      itemShape[field.name] = fieldSchema(field)
    }
    shape[section.name] = z
      .array(z.object(itemShape))
      .min(section.minItems ?? 0, { message: "حداقل یک مورد وارد شود" })
      .max(
        section.maxItems ?? Infinity,
        { message: `حداکثر ${section.maxItems} مورد مجاز است` }
      )
  }

  return z.object(shape) as ZodSchema<FormValues>
}
