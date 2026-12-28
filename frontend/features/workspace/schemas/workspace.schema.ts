import { z } from "zod"
import { workspaceCopy } from "../constants/workspace.copy"

/** Mirrors backend CreateWorkspaceRequest contract ({ name }). */
export const workspaceSchema = z.object({
  name: z.string().min(1, workspaceCopy.errors.nameRequired).max(255),
})

export type WorkspaceFormValues = z.infer<typeof workspaceSchema>

export const workspaceDefaultValues: WorkspaceFormValues = {
  name: "",
}

export const workspaceFieldNames = Object.keys(workspaceDefaultValues) as ReadonlyArray<
  keyof WorkspaceFormValues
>
