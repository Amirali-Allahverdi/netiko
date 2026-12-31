import {
  CurrentUserResponseSchema,
  UpdateCurrentUserRequestSchema,
} from "@/contracts"
import type {
  CurrentUserResponseDto,
  UpdateCurrentUserRequestDto,
} from "@/contracts"

export type {
  CurrentUserResponseDto,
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
}
