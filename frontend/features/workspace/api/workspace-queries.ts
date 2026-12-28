"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { workspaceService } from "./workspace-service"
import { queryKeys } from "@/lib/query/query-keys"
import type { CreateWorkspaceRequestDto, WorkspaceResponseDto } from "@/contracts"

export function useCreateWorkspace() {
  const queryClient = useQueryClient()

  return useMutation<WorkspaceResponseDto, Error, CreateWorkspaceRequestDto>({
    mutationKey: [...queryKeys.workspaces.all, "create"],
    mutationFn: workspaceService.createWorkspace,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.workspaces.all })
    },
  })
}
