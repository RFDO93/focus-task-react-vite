import { apiClient } from '@core/lib'
import type { User } from '@core/types'

/** GET /auth/me */
export function getMe(): Promise<User> {
  return apiClient.get<User>('/auth/me')
}
