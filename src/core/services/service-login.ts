import { apiClient } from '@core/lib'
import type { AuthResponse, LoginRequest } from '@core/types'

/** POST /auth/login */
export function login(request: LoginRequest): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>('/auth/login', request)
}
