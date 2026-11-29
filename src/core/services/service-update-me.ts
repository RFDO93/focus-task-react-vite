import { apiClient } from '@core/lib'
import type { UpdateMeRequest, User } from '@core/types'

/** PATCH /auth/me */
export function updateMe(changes: UpdateMeRequest): Promise<User> {
  return apiClient.patch<User>('/auth/me', changes)
}
