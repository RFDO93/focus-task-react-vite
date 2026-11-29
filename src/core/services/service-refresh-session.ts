import { apiClient } from '@core/lib'
import type { AuthResponse } from '@core/types'

/** POST /auth/refresh (compartido con los reintentos del cliente; guarda los tokens nuevos). */
export function refreshSession(): Promise<AuthResponse> {
  return apiClient.refreshSession()
}
