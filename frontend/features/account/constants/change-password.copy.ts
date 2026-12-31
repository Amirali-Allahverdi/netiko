export const changePasswordCopy = {
  metaTitle: "تغییر رمز عبور",
  title: "تغییر رمز عبور",
  description:
    "برای تغییر رمز عبور، رمز عبور فعلی و رمز عبور جدید را وارد کنید.",
  fields: {
    old_password: {
      label: "رمز عبور فعلی",
      placeholder: "رمز عبور فعلی را وارد کنید",
    },
    new_password: {
      label: "رمز عبور جدید",
      placeholder: "رمز عبور جدید",
    },
    confirm_new_password: {
      label: "تایید رمز عبور جدید",
      placeholder: "رمز عبور جدید را دوباره وارد کنید",
    },
  },
  submit: "تغییر رمز عبور",
  submitting: "در حال تغییر رمز عبور…",
  toast: {
    successTitle: "رمز عبور با موفقیت تغییر کرد.",
    errorTitle: "تغییر رمز عبور با خطا مواجه شد.",
  },
  errors: {
    oldPasswordRequired: "لطفاً رمز عبور فعلی را وارد کنید.",
    newPasswordRequired: "لطفاً رمز عبور جدید را وارد کنید.",
    passwordTooShort: "رمز عبور باید حداقل ۸ کاراکتر باشد.",
    confirmPasswordRequired: "لطفاً تایید رمز عبور را وارد کنید.",
    passwordsDoNotMatch: "رمز عبور جدید و تایید آن مطابقت ندارند.",
    unknown: "خطایی پیش آمد. لطفاً دوباره تلاش کنید.",
  },
} as const
