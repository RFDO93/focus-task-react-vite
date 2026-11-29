import { apiClient } from '@core/lib'
import type { ResetPasswordRequest } from '@core/types'

/** POST /auth/reset-password */
export function resetPassword(request: ResetPasswordRequest): Promise<void> {
  return apiClient.post<void>('/auth/reset-password', request)
}
