export { WorkspaceCreateForm } from "./components/workspace-create-form"

export { workspaceCopy } from "./constants/workspace.copy"

export {
  workspaceService,
  type AvailabilityResult,
} from "./api"

export { useCreateWorkspace } from "./api/workspace-queries"

export {
  useWorkspaceCreateForm,
  type UseWorkspaceCreateFormReturn,
} from "./hooks/use-workspace-create-form"

export {
  useWorkspaceAvailability,
  type AvailabilityStatus,
  type UseWorkspaceAvailabilityReturn,
} from "./hooks/use-workspace-availability"

export { normalizeWorkspaceSlug, workspaceSlugIsValid } from "./lib/slug"
