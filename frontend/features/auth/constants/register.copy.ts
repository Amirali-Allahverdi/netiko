export const registerCopy = {
  metaTitle: "ثبت نام",
  title: "ثبت نام",
  description: "یک حساب کاربری جدید بسازید",
  fields: {
    username: { label: "نام کاربری", placeholder: "نام کاربری" },
    email: { label: "پست الکترونیک", placeholder: "ایمیل" },
    first_name: { label: "نام", placeholder: "نام" },
    last_name: { label: "نام خانوادگی", placeholder: "نام خانوادگی" },
    password: { label: "رمز عبور", placeholder: "رمز عبور" },
  },
  submit: "ثبت نام",
  submitting: "در حال ثبت نام…",
  toast: {
    successTitle: "ثبت نام با موفقیت انجام شد.",
    errorTitle: "ثبت نام ناموفق بود",
  },
  errors: {
    usernameRequired: "نام کاربری الزامی است.",
    emailRequired: "پست الکترونیک الزامی است.",
    emailInvalid: "آدرس پست الکترونیک نامعتبر است.",
    passwordRequired: "رمز عبور الزامی است.",
    unknown: "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
  },
} as const
