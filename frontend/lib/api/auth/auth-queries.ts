'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authClient } from '@/lib/api/client';
import { queryKeys } from '@/lib/query/query-keys';
import type { LoginResponse } from '@/lib/api/auth/auth-client';
import type { ObtainTokenRequestDto } from '@/contracts';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, Error, ObtainTokenRequestDto>({
    mutationKey: [...queryKeys.auth.all, 'login'],
    mutationFn: authClient.login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
    },
  });
}
