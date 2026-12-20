export const loginCopy = {
  metaTitle: "ورود به سیستم",
  title: "ورود به سیستم",
  description: "نام کاربری و رمز عبور خود را وارد کنید",
  fields: {
    username: { label: "نام کاربری", placeholder: "نام کاربری" },
    password: { label: "رمز عبور", placeholder: "رمز عبور" },
  },
  submit: "ورود",
  submitting: "در حال ورود…",
  toast: {
    successTitle: "با موفقیت وارد شدید.",
    errorTitle: "ورود ناموفق بود",
  },
  errors: {
    usernameRequired: "نام کاربری الزامی است.",
    passwordRequired: "رمز عبور الزامی است.",
    unknown: "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
  },
} as const
