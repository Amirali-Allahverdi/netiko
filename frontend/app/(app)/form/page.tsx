"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card } from "@/components/ui/card"
import { DynamicForm, type FormDefinition } from "@/components/form"
import { buildFormSchema } from "@/lib/form/schema-builder"
import type {
  FormFieldDefinition,
  RepeatableSectionDefinition,
} from "@/lib/form/field-types"

const baseFields: FormFieldDefinition[] = [
  {
    id: "first-name",
    name: "firstName",
    type: "text",
    label: "نام",
    placeholder: "نام را وارد کنید",
    required: true,
    minLength: 2,
    maxLength: 50,
    colSpan: 1,
  },
  {
    id: "last-name",
    name: "lastName",
    type: "text",
    label: "نام خانوادگی",
    placeholder: "نام خانوادگی را وارد کنید",
    required: true,
    minLength: 2,
    maxLength: 50,
    colSpan: 1,
  },
  {
    id: "email",
    name: "email",
    type: "email",
    label: "پست الکترونیک",
    placeholder: "example@domain.com",
    required: true,
    colSpan: 2,
  },
  {
    id: "phone",
    name: "phone",
    type: "text",
    label: "شماره تماس",
    placeholder: "۰۹۱۲۳۴۵۶۷۸۹",
    required: false,
    pattern: "^(\\+98|0)?9\\d{9}$",
    colSpan: 1,
  },
  {
    id: "birth-date",
    name: "birthDate",
    type: "date",
    label: "تاریخ تولد",
    required: false,
    colSpan: 1,
  },
  {
    id: "gender",
    name: "gender",
    type: "select",
    label: "جنسیت",
    required: false,
    options: [
      { label: "مرد", value: "male" },
      { label: "زن", value: "female" },
      { label: "其他", value: "other" },
    ],
    placeholder: "انتخاب کنید",
    colSpan: 1,
  },
  {
    id: "city",
    name: "city",
    type: "text",
    label: "شهر",
    placeholder: "شهر را وارد کنید",
    required: false,
    colSpan: 1,
  },
  {
    id: "province",
    name: "province",
    type: "text",
    label: "استان",
    placeholder: "استان را وارد کنید",
    required: false,
    colSpan: 1,
  },
  {
    id: "postal-code",
    name: "postalCode",
    type: "text",
    label: "کد پستی",
    placeholder: "۱۲۳۴۵۶۷۸۹۰",
    required: false,
    pattern: "^\\d{10}$",
    colSpan: 1,
  },
  {
    id: "bio",
    name: "bio",
    type: "textarea",
    label: "درباره خودت",
    placeholder: "یک خلاصه کوتاه از خود بنویسید...",
    required: false,
    minLength: 10,
    maxLength: 500,
    colSpan: 2,
  },
  {
    id: "newsletter",
    name: "newsletter",
    type: "switch",
    label: "عضویت در خبرنامه",
    required: false,
    defaultValue: false,
    description: "آخبار و پیشنهادها را دریافت کنید",
    colSpan: 2,
  },
  {
    id: "terms",
    name: "terms",
    type: "checkbox",
    label: "من با شرایط و ضوابط موافقم",
    required: true,
    defaultValue: false,
    colSpan: 2,
  },
]

const repeatableSections: RepeatableSectionDefinition[] = [
  {
    id: "work-history",
    name: "workHistory",
    label: "سابقه شغلی",
    minItems: 0,
    maxItems: 5,
    addButtonLabel: "افزودن شغل قبلی",
    fields: [
      {
        id: "company",
        name: "company",
        type: "text",
        label: "نام شرکت",
        required: true,
        colSpan: 1,
      },
      {
        id: "position",
        name: "position",
        type: "text",
        label: "پوزیشن",
        required: true,
        colSpan: 1,
      },
      {
        id: "start-date",
        name: "startDate",
        type: "date",
        label: "تاریخ شروع",
        required: true,
        colSpan: 1,
      },
      {
        id: "end-date",
        name: "endDate",
        type: "date",
        label: "تاریخ پایان",
        required: false,
        colSpan: 1,
      },
      {
        id: "description",
        name: "description",
        type: "textarea",
        label: "شرح کار",
        required: false,
        colSpan: 2,
      },
    ],
  },
]

const definition: FormDefinition = {
  id: "registration-form",
  title: "ثبت نام سیستم نیتکو",
  description: "لطفاً تمام فیلدهای ضروری را پر کنید. marcó با * الزامی است.",
  fields: baseFields,
  repeatableSections: repeatableSections,
  submitLabel: "ثبت نهایی",
  resetLabel: "پاکسازی فرم",
}

const validationSchema = buildFormSchema(definition)

export default function FormPage() {
  const [submitted, setSubmitted] = useState<Record<string, unknown> | null>(null)

  const form = useForm({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(validationSchema as any),
    defaultValues: {
      newsletter: false,
      terms: false,
    },
  })

  const onSubmit = async (values: Record<string, unknown>) => {
    setSubmitted(values)
    form.reset({ newsletter: false, terms: false })
  }

  return (
    <div className="flex min-h-svh p-6 md:p-12">
      <div className="flex max-w-5xl w-full flex-col gap-6">
        <Card className="w-full">
          <DynamicForm
            definition={definition}
            form={form as never}
            onSubmit={onSubmit}
          />
        </Card>

        {submitted && (
          <Card className="w-full border-success/20 bg-success/5">
            <h3 className="text-sm font-medium text-success-foreground mb-2">
              داده‌های ارسالی:
            </h3>
            <pre className="text-xs overflow-x-auto bg-muted p-3 rounded-xl text-muted-foreground">
              {JSON.stringify(submitted, null, 2)}
            </pre>
          </Card>
        )}
      </div>
    </div>
  )
}
