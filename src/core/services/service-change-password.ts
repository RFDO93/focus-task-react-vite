import { apiClient } from '@core/lib'
import type { AuthResponse, ChangePasswordRequest } from '@core/types'

/** POST /auth/change-password (cierra las demás sesiones y devuelve una nueva para este dispositivo) */
export function changePassword(request: ChangePasswordRequest): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>('/auth/change-password', request)
}
