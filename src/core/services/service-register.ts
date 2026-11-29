import { apiClient } from '@core/lib'
import type { AuthResponse, RegisterRequest } from '@core/types'

/** POST /auth/register */
export function register(request: RegisterRequest): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>('/auth/register', request)
}
