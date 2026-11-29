import { apiClient } from '@core/lib'
import type { Settings, UpdateSettingsRequest } from '@core/types'

/** PATCH /settings */
export function updateSettings(changes: UpdateSettingsRequest): Promise<Settings> {
  return apiClient.patch<Settings>('/settings', changes)
}
