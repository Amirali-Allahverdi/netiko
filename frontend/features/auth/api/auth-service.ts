import { z } from "zod"
import {
  CurrentUserResponseSchema,
  ObtainTokenRequestSchema,
  RegisterAccountRequestSchema,
  RegisteredUserResponseSchema,
} from "@/contracts"
import type {
  CurrentUserResponseDto,
  ObtainTokenRequestDto,
  RegisterAccountRequestDto,
  RegisteredUserResponseDto,
} from "@/contracts"
import {
  apiRequest,
  requestNextApi,
} from "@/lib/api/client/api-client"

const LoginResponseSchema = z.object({
  user: CurrentUserResponseSchema,
})

const SessionMutationResponseSchema = z.object({
  ok: z.boolean(),
})

export type LoginResponse = {
  user: CurrentUserResponseDto
}

const RegisterResponseSchema = RegisteredUserResponseSchema

export type RegisterResponse = RegisteredUserResponseDto

export const authService = {
  login(payload: ObtainTokenRequestDto): Promise<LoginResponse> {
    return requestNextApi("/api/auth/login", {
      method: "POST",
      body: payload,
      requestSchema: ObtainTokenRequestSchema,
      responseSchema: LoginResponseSchema,
    })
  },

  register(payload: RegisterAccountRequestDto): Promise<RegisterResponse> {
    return apiRequest("/api/accounts/register/", {
      method: "POST",
      body: payload,
      requestSchema: RegisterAccountRequestSchema,
      responseSchema: RegisterResponseSchema,
    })
  },

  async logout(): Promise<void> {
    await requestNextApi("/api/auth/logout", {
      method: "POST",
      responseSchema: SessionMutationResponseSchema,
    })
  },

  async refresh(): Promise<void> {
    await requestNextApi("/api/auth/refresh", {
      method: "POST",
      responseSchema: SessionMutationResponseSchema,
    })
  },
}
