import {
  ChangePasswordRequestSchema,
  CurrentUserResponseSchema,
  DetailMessageResponseSchema,
  UpdateCurrentUserRequestSchema,
} from "@/contracts"
import type {
  ChangePasswordRequestDto,
  CurrentUserResponseDto,
  DetailMessageResponseDto,
  UpdateCurrentUserRequestDto,
} from "@/contracts"

export type {
  ChangePasswordRequestDto,
  CurrentUserResponseDto,
  DetailMessageResponseDto,
  UpdateCurrentUserRequestDto,
}
import { apiRequest } from "@/lib/api/client/api-client"

/**
 * Account API service.
 *
 * All account API communication lives here. Presentational components and hooks
 * must not call the backend directly.
 *
 * Backend contract (PUT /api/accounts/me/):
 * - Authentication required (IsAuthenticated).
 * - Accepts optional email / first_name / last_name. id, username, date_joined
 *   are read-only. Omitted writable fields are preserved by the backend.
 * - Returns the full current-user object on success.
 */
export const accountService = {
  updateCurrentUser(
    payload: UpdateCurrentUserRequestDto
  ): Promise<CurrentUserResponseDto> {
    return apiRequest("/api/accounts/me/", {
      method: "PUT",
      body: payload,
      requestSchema: UpdateCurrentUserRequestSchema,
      responseSchema: CurrentUserResponseSchema,
    })
  },

  /**
   * POST /api/accounts/change-password/.
   *
   * Backend contract:
   * - Authentication required (IsAuthenticated); JWT cookies are handled by the
   *   BFF, so no tokens are exposed to JavaScript.
   * - Body: { old_password, new_password }. The current password is verified
   *   before the new one is set.
   * - new_password runs through Django's password validators (minimum length,
   *   common-password, numeric, attribute-similarity).
   * - Success returns { detail: "Password updated." } with HTTP 200. Existing
   *   sessions/tokens are NOT invalidated by the backend, so no sign-out is
   *   triggered here.
   * - Validation/auth failures return 400/401 with field_errors mapped by the
   *   centralized ApiError handling.
   */
  changePassword(
    payload: ChangePasswordRequestDto
  ): Promise<DetailMessageResponseDto> {
    return apiRequest("/api/accounts/change-password/", {
      method: "POST",
      body: payload,
      requestSchema: ChangePasswordRequestSchema,
      responseSchema: DetailMessageResponseSchema,
    })
  },
}
