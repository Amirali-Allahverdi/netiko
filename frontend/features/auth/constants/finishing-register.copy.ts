export const finishingRegisterCopy = {
  metaTitle: "اتمام ثبت نام",
  title: "اتمام فرآیند ثبت نام",
  description:
    "با وارد کردن نام و نام خانوادگی خود ، فرآیند ثبت نام خود را به پایان برسانید",
  fields: {
    first_name: { label: "نام", placeholder: "نام" },
    last_name: { label: "نام خانوادگی", placeholder: "نام خانوادگی" },
  },
  submit: "تکمیل ثبت نام",
  submitting: "در حال تکمیل ...",
  toast: {
    successTitle: "اطلاعات شما با موفقیت ثبت شد",
    errorTitle: "خطا در تکمیل اطلاعات",
  },
  errors: {
    firstNameRequired: "نام الزامی است",
    lastNameRequired: "نام خانوادگی الزامی است",
    unknown: "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
  },
} as const
