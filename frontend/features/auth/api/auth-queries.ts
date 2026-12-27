'use client'

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from './auth-service';
import { queryKeys } from '@/lib/query/query-keys';
import type { LoginResponse, RegisterResponse } from './auth-service';
import type { ObtainTokenRequestDto, RegisterAccountRequestDto } from '@/contracts';

export function useLogin() {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, Error, ObtainTokenRequestDto>({
    mutationKey: [...queryKeys.auth.all, 'login'],
    mutationFn: authService.login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me() });
    },
  });
}

export function useRegister() {
  return useMutation<RegisterResponse, Error, RegisterAccountRequestDto>({
    mutationKey: [...queryKeys.auth.all, 'register'],
    mutationFn: authService.register,
  });
}

export function useRefresh() {
  return useMutation({
    mutationFn: authService.refresh,
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
    },
  });
}
