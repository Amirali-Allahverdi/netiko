import {
  fallbackErrorCodeForStatus,
  normalizeErrorCode,
  type ApiErrorCode,
} from './error-codes';
import { faMessage } from './messages/fa';

export type ApiErrorKind =
  | 'http'
  | 'network'
  | 'timeout'
  | 'aborted'
  | 'request_validation'
  | 'response_validation'
  | 'configuration';

export type FieldErrors = Record<string, string[]>;

export interface SerializedApiError {
  kind: ApiErrorKind;
  message: string;
  status?: number;
  code?: string;
  fieldErrors?: FieldErrors;
  requestId?: string;
}

export interface NormalizedApiError {
  code: ApiErrorCode;
  message: string;
  status?: number;
  fieldErrors: FieldErrors;
  requestId?: string;
  details?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function collectMessages(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectMessages);
  if (isRecord(value)) {
    return Object.values(value).flatMap(collectMessages);
  }
  return [];
}

function extractFieldErrors(payload: unknown): FieldErrors {
  if (!isRecord(payload)) return {};

  const source = isRecord(payload.field_errors)
    ? payload.field_errors
    : isRecord(payload.errors)
      ? payload.errors
      : payload;
  const result: FieldErrors = {};

  for (const [key, value] of Object.entries(source)) {
    if (
      key === 'detail' ||
      key === 'code' ||
      key === 'message' ||
      key === 'field_errors' ||
      key === 'errors'
    ) {
      continue;
    }
    const messages = collectMessages(value);
    if (messages.length > 0) result[key] = messages;
  }

  return result;
}

function extractIssueFieldErrors(details: unknown): FieldErrors {
  if (!Array.isArray(details)) return {};

  const result: FieldErrors = {};
  for (const candidate of details) {
    if (!isRecord(candidate) || typeof candidate.message !== 'string') continue;
    if (!Array.isArray(candidate.path)) continue;

    const path = candidate.path.map(String).join('.') || '_form';
    (result[path] ??= []).push(candidate.message);
  }
  return result;
}

function readString(
  value: unknown,
  key: string,
): string | undefined {
  if (!isRecord(value)) return undefined;
  const candidate = value[key];
  return typeof candidate === 'string' ? candidate : undefined;
}

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  readonly status?: number;
  readonly code: ApiErrorCode | string;
  readonly fieldErrors: FieldErrors;
  readonly requestId?: string;
  readonly details?: unknown;

  constructor(params: {
    kind: ApiErrorKind;
    message: string;
    status?: number;
    code?: ApiErrorCode | string;
    fieldErrors?: FieldErrors;
    requestId?: string;
    details?: unknown;
    cause?: unknown;
  }) {
    super(params.message);
    this.name = 'ApiError';
    this.kind = params.kind;
    this.status = params.status;
    this.code = params.code ?? 'UNKNOWN_ERROR';
    this.fieldErrors = params.fieldErrors ?? {};
    this.requestId = params.requestId;
    this.details = params.details;
    if (params.cause !== undefined) {
      (this as Error & { cause?: unknown }).cause = params.cause;
    }
  }

  static fromHttp(
    status: number,
    payload: unknown,
    requestId?: string,
  ): ApiError {
    const fieldErrors = extractFieldErrors(payload);
    const code =
      normalizeErrorCode(readString(payload, 'code')) ??
      fallbackErrorCodeForStatus(status, Object.keys(fieldErrors).length > 0);

    return new ApiError({
      kind: 'http',
      status,
      message: faMessage(code),
      code,
      fieldErrors,
      requestId,
      details: payload,
    });
  }

  static network(cause?: unknown): ApiError {
    return new ApiError({
      kind: 'network',
      message: faMessage('NETWORK_ERROR'),
      code: 'NETWORK_ERROR',
      cause,
    });
  }

  static timeout(cause?: unknown): ApiError {
    return new ApiError({
      kind: 'timeout',
      message: faMessage('REQUEST_TIMEOUT'),
      code: 'REQUEST_TIMEOUT',
      cause,
    });
  }

  static aborted(cause?: unknown): ApiError {
    return new ApiError({
      kind: 'aborted',
      message: faMessage('REQUEST_ABORTED'),
      code: 'REQUEST_ABORTED',
      cause,
    });
  }

  static requestValidation(
    message: string,
    details?: unknown,
    code: ApiErrorCode = 'REQUEST_VALIDATION_ERROR',
  ): ApiError {
    return new ApiError({
      kind: 'request_validation',
      message: faMessage(code, message),
      code,
      details,
      fieldErrors: extractIssueFieldErrors(details),
    });
  }

  static responseValidation(message: string, details?: unknown): ApiError {
    return new ApiError({
      kind: 'response_validation',
      message: faMessage('RESPONSE_VALIDATION_ERROR', message),
      code: 'RESPONSE_VALIDATION_ERROR',
      details,
    });
  }

  static configuration(message: string): ApiError {
    return new ApiError({
      kind: 'configuration',
      message: faMessage('CONFIGURATION_ERROR', message),
      code: 'CONFIGURATION_ERROR',
    });
  }

  static unauthorized(cause?: unknown): ApiError {
    return new ApiError({
      kind: 'http',
      status: 401,
      message: faMessage('AUTHENTICATION_REQUIRED'),
      code: 'AUTHENTICATION_REQUIRED',
      cause,
    });
  }

  toJSON(): SerializedApiError {
    return {
      kind: this.kind,
      message: this.message,
      ...(this.status !== undefined ? { status: this.status } : {}),
      ...(this.code ? { code: this.code } : {}),
      ...(Object.keys(this.fieldErrors).length > 0
        ? { fieldErrors: this.fieldErrors }
        : {}),
      ...(this.requestId ? { requestId: this.requestId } : {}),
    };
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (error instanceof ApiError) {
    const code =
      normalizeErrorCode(error.code) ??
      fallbackErrorCodeForStatus(
        error.status ?? 0,
        Object.keys(error.fieldErrors).length > 0,
      );

    return {
      code,
      message: faMessage(code),
      status: error.status,
      fieldErrors: error.fieldErrors,
      ...(error.requestId ? { requestId: error.requestId } : {}),
      details: error.details,
    };
  }

  return {
    code: 'UNKNOWN_ERROR',
    message: faMessage('UNKNOWN_ERROR'),
    fieldErrors: {},
    details: error,
  };
}

/** Safe, UI-facing message helper. Do not render `details` directly. */
export function getApiErrorMessage(error: unknown): string {
  return normalizeApiError(error).message;
}