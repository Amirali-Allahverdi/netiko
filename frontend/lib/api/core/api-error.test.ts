import { describe, it, expect } from 'vitest'
import { ApiError, getApiErrorMessage, normalizeApiError } from './api-error'

describe('ApiError localization', () => {
  it('uses the backend code to select a Persian message', () => {
    const error = ApiError.fromHttp(400, {
      code: 'TASK_INVALID_STATUS',
      detail: 'Invalid status.',
    })

    expect(error.code).toBe('TASK_INVALID_STATUS')
    expect(error.message).toBe('وضعیت وظیفه معتبر نیست.')
    expect(getApiErrorMessage(error)).toBe(error.message)
  })

  it('extracts field errors from the backend payload', () => {
    const error = ApiError.fromHttp(400, {
      code: 'VALIDATION_ERROR',
      detail: 'One or more fields are invalid.',
      field_errors: {
        email: ['This field is required.'],
      },
    })

    expect(error.fieldErrors).toEqual({
      email: ['This field is required.'],
    })
  })

  it('falls back to a status-based code when the backend sends no known code', () => {
    const error = ApiError.fromHttp(403, { detail: 'Forbidden' })

    expect(error.code).toBe('FORBIDDEN')
    expect(error.message).toBe('دسترسی به این منبع مجاز نیست.')
  })

  it('uses a validation code for 400 responses with field errors', () => {
    const error = ApiError.fromHttp(400, {
      detail: 'Invalid.',
      errors: { email: ['Already taken.'] },
    })

    expect(error.code).toBe('VALIDATION_ERROR')
    expect(error.fieldErrors).toEqual({ email: ['Already taken.'] })
  })

  it('normalizes arbitrary errors to a safe Persian message', () => {
    const normalized = normalizeApiError(new Error('database password leaked'))

    expect(normalized.code).toBe('UNKNOWN_ERROR')
    expect(normalized.message).toBe('خطایی رخ داد. لطفاً دوباره تلاش کنید.')
  })
})