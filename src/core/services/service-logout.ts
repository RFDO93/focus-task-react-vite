import { apiClient } from '@core/lib'

/** POST /auth/logout (idempotente) */
export function logout(refreshToken: string): Promise<void> {
  return apiClient.post<void>('/auth/logout', { refreshToken })
}
