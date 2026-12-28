import {
  API_ROUTES,
  CreateWorkspaceRequestSchema,
  WorkspaceResponseSchema,
} from "@/contracts"
import type {
  CreateWorkspaceRequestDto,
  WorkspaceResponseDto,
} from "@/contracts"
import { apiRequest } from "@/lib/api/client/api-client"

export interface AvailabilityResult {
  available: boolean
}

/**
 * Workspace API service.
 *
 * All workspace API communication lives here. Presentational components and
 * hooks must not call the backend directly.
 *
 * Backend limitation (documented): there is no dedicated workspace
 * availability-checking endpoint. The scoped workspace list
 * (GET /api/workspaces/) only returns the caller's own memberships and cannot
 * answer global slug uniqueness. Until a backend endpoint is added
 * (e.g. GET /api/workspaces/available/?slug=), checkAvailability is a
 * client-side best-effort check. The authoritative uniqueness check happens at
 * creation time (POST /api/workspaces/), where a uniqueness conflict is
 * handled gracefully.
 */
export const workspaceService = {
  createWorkspace(payload: CreateWorkspaceRequestDto): Promise<WorkspaceResponseDto> {
    return apiRequest(API_ROUTES.workspaces.list, {
      method: "POST",
      body: payload,
      requestSchema: CreateWorkspaceRequestSchema,
      responseSchema: WorkspaceResponseSchema,
    })
  },

  async checkAvailability(slug: string): Promise<AvailabilityResult> {
    // Best-effort client-side availability: a non-empty normalized slug is
    // treated as available because no backend endpoint can confirm global
    // slug uniqueness. See module note above.
    return { available: slug.length > 0 }
  },
}
