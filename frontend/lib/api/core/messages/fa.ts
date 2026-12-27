import type { ApiErrorCode } from '../error-codes';

export const faMessages = {
  AUTH_INVALID_CREDENTIALS: 'نام کاربری یا رمز عبور نادرست است.',
  AUTH_TOKEN_INVALID: 'نشان احراز هویت نامعتبر یا منقضی است.',
  AUTHENTICATION_REQUIRED: 'برای دسترسی باید وارد شوید.',
  AUTH_EMAIL_EXISTS: 'این پست الکترونیک قبلاً ثبت شده است.',
  AUTH_OLD_PASSWORD_INVALID: 'رمز عبور فعلی نادرست است.',
  AUTH_USER_NOT_FOUND: 'کاربری با این اطلاعات یافت نشد.',
  AUTH_INVALID_LOGIN_PAYLOAD: 'داده‌های ورود نامعتبر است.',
  AUTH_NO_REFRESH_SESSION: 'نشست فعالی برای به‌روزرسانی توکن پیدا نشد.',
  AUTH_INVALID_TOKEN_RESPONSE: 'پاسخ سرویس احراز هویت نامعتبر بود.',
  AUTH_INVALID_USER_RESPONSE: 'پاسخ سرویس کاربران نامعتبر بود.',
  AUTH_SERVICE_UNAVAILABLE: 'سرویس احراز هویت در دسترس نیست. لطفاً بعداً تلاش کنید.',
  AUTH_SERVICE_TIMEOUT: 'سرویس احراز هویت پاسخ نداد. لطفاً دوباره تلاش کنید.',

  VALIDATION_ERROR: 'داده‌های ارسالی نامعتبر است.',
  WORKSPACE_NOT_MEMBER: 'شما عضو این فضای کاری نیستید.',
  WORKSPACE_USER_ALREADY_MEMBER: 'این کاربر از قبل عضو فضای کاری است.',
  WORKSPACE_OWNER_CANNOT_BE_REMOVED: 'نمی‌توان مالک فضای کاری را حذف کرد.',
  WORKSPACE_ADMIN_REQUIRED: 'برای این عمل باید مدیر فضای کاری باشید.',
  TEAM_NOT_MEMBER: 'شما عضو این تیم نیستید.',
  TEAM_USER_JOIN_WORKSPACE_FIRST: 'پیش‌نیاز عضویت در فضای کاری، عضویت در تیم است.',
  TEAM_USER_ALREADY_MEMBER: 'این کاربر از قبل در این تیم است.',
  TEAM_LEAD_OR_ADMIN_REQUIRED: 'برای این عمل باید رهبر تیم یا مدیر فضای کاری باشید.',
  TASK_PROJECT_NOT_TEAM_MEMBER: 'شما عضو تیم پروژه این وظیفه نیستید.',
  TASK_ASSIGNEE_NOT_TEAM_MEMBER: "تخصیص‌دهنده باید عضو تیم این وظیفه باشد.",
  TASK_INVALID_STATUS: 'وضعیت وظیفه معتبر نیست.',
  ASSIGNMENT_RULE_LABEL_REQUIRED: 'استراتژی بر اساس برچسب به یک برچسب نیاز دارد.',
  ASSIGNMENT_RULE_TARGET_USER_REQUIRED: 'این استراتژی به یک کاربر هدف نیاز دارد.',

  PERMISSION_DENIED: 'شما مجاز به انجام این عمل نیستید.',
  BAD_REQUEST: 'درخواست ارسالی نامعتبر است.',
  UNAUTHORIZED: 'احراز هویت نامعتبر است.',
  FORBIDDEN: 'دسترسی به این منبع مجاز نیست.',
  NOT_FOUND: 'مورد درخواستی یافت نشد.',
  CONFLICT: 'این عمل با وضعیت فعلی منبع در تعارض است.',
  UNPROCESSABLE_ENTITY: 'درخواست قابل پردازش نیست.',
  TOO_MANY_REQUESTS: 'تعداد درخواست‌ها بیش از حد مجاز است. کمی بعد تلاش کنید.',
  METHOD_NOT_ALLOWED: 'این متد برای این نقطه پایانی مجاز نیست.',
  UNSUPPORTED_MEDIA_TYPE: 'نوع داده ارسالی پشتیبانی نمی‌شود.',
  INVALID_JSON: 'بدنه درخواست قابل پارس نیست.',
  PAYLOAD_TOO_LARGE: 'داده ارسالی بیش از حد بزرگ است.',
  BAD_GATEWAY: 'سرویس پس‌زمینه پاسخ نامعتبر داد.',
  SERVICE_UNAVAILABLE: 'سرویس در دسترس نیست. لطفاً بعداً تلاش کنید.',
  GATEWAY_TIMEOUT: 'سرویس پس‌زمینه پاسخ نداد.',
  INTERNAL_SERVER_ERROR: 'سرور خطای داخلی رخ داد. لطفاً دوباره تلاش کنید.',

  REQUEST_VALIDATION_ERROR: 'درخواست مطابق قرارداد API نیست.',
  RESPONSE_VALIDATION_ERROR: 'پاسخ سرور با قرارداد API هم‌خوان نیست.',
  CONFIGURATION_ERROR: 'تنظیمات برنامه ناقص یا نادرست است.',
  NETWORK_ERROR: 'اتصال به سرور برقرار نشد. اتصال خود را بررسی کنید.',
  REQUEST_TIMEOUT: 'درخواست بیش از زمان مجاز طول کشید.',
  REQUEST_ABORTED: 'درخواست لغو شد.',
  UNKNOWN_ERROR: 'خطایی رخ داد. لطفاً دوباره تلاش کنید.',
} as const satisfies Record<ApiErrorCode, string>;

export function faMessage(code: string | undefined, fallback?: string): string {
  if (code && Object.prototype.hasOwnProperty.call(faMessages, code)) {
    return faMessages[code as keyof typeof faMessages];
  }
  return fallback ?? faMessages.UNKNOWN_ERROR;
}