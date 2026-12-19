export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "email"
  | "password"
  | "select"
  | "checkbox"
  | "switch"
  | "date"
  | "radio"

export interface FormFieldOption {
  label: string
  value: string | number | boolean
}

export interface FormFieldDefinition {
  id: string
  name: string
  type: FieldType
  label: string
  placeholder?: string
  required?: boolean
  options?: FormFieldOption[]
  defaultValue?: string | number | boolean | boolean[]
  min?: number
  max?: number
  minLength?: number
  maxLength?: number
  pattern?: string
  description?: string
  disabled?: boolean
  hidden?: boolean
  colSpan?: 1 | 2
}

export interface RepeatableSectionDefinition {
  id: string
  name: string
  label: string
  fields: FormFieldDefinition[]
  minItems?: number
  maxItems?: number
  addButtonLabel?: string
  removeButtonLabel?: string
}

export interface FormDefinition {
  id: string
  title: string
  description?: string
  fields: FormFieldDefinition[]
  repeatableSections?: RepeatableSectionDefinition[]
  submitLabel?: string
  resetLabel?: string
}

export type FormValues = Record<string, unknown>
