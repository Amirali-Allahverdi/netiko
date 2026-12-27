import { fallbackErrorCodeForStatus, normalizeErrorCode } from './error-codes';
import { faMessage } from './messages/fa';

export interface HttpErrorOptions {
  code?: string;
  message?: string;
  fieldErrors?: Record<string, string[]>;
  extra?: Record<string, unknown>;
}

export function jsonError(
  status: number,
  options: HttpErrorOptions | string,
  extraHeaders?: HeadersInit,
): Response {
  const normalized = typeof options === 'string' ? { message: options } : options;
  const code =
    normalizeErrorCode(normalized.code) ??
    fallbackErrorCodeForStatus(status, Boolean(normalized.fieldErrors));

  const body: Record<string, unknown> = {
    code,
    detail: faMessage(code, normalized.message),
  };

  if (normalized.fieldErrors) body.field_errors = normalized.fieldErrors;
  if (normalized.extra) body.extra = normalized.extra;

  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', ...extraHeaders },
  });
}