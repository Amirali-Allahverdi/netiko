import {
  API_ROUTES,
  CreateWorkspaceRequestSchema,
  PaginatedWorkspaceResponseSchema,
  WorkspaceResponseSchema,
} from "@/contracts"
import type {
  CreateWorkspaceRequestDto,
  WorkspaceResponseDto,
} from "@/contracts"
import { apiRequest } from "@/lib/api/client/api-client"

export interface AvailabilityResult {
  /**
   * `true` only when the backend has explicitly confirmed the slug is not in
   * use. `false` when the backend confirms the slug is taken. `null` when the
   * backend cannot confirm global availability (no dedicated availability
   * endpoint exists); the frontend must never fabricate `true`.
   */
  available: boolean | null
}

/**
 * Workspace API service.
 *
 * All workspace API communication lives here. Presentational components and
 * hooks must not call the backend directly.
 *
 * Backend limitation (documented): there is no dedicated workspace
 * availability-checking endpoint. The scoped workspace list
 * (GET /api/workspaces/) only returns the caller's own memberships, so it can
 * confirm a slug is taken only when it belongs to the current user. It cannot
 * answer global slug uniqueness. `checkAvailability` therefore queries the
 * real list and reports `taken` only on an exact slug match; it never
 * fabricates `available: true`. The authoritative uniqueness check remains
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
    const response = await apiRequest(API_ROUTES.workspaces.list, {
      method: "GET",
      responseSchema: PaginatedWorkspaceResponseSchema,
    })

    const taken = response.results.some((workspace) => workspace.slug === slug)

    return { available: taken ? false : null }
  },
}
