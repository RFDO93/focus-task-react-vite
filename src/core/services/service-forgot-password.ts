import { apiClient } from '@core/lib'
import type { ForgotPasswordRequest } from '@core/types'

/** POST /auth/forgot-password (204 siempre: no revela si el email existe) */
export function forgotPassword(request: ForgotPasswordRequest): Promise<void> {
  return apiClient.post<void>('/auth/forgot-password', request)
}
