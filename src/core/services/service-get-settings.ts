import { apiClient } from '@core/lib'
import type { Settings } from '@core/types'

/** GET /settings */
export function getSettings(): Promise<Settings> {
  return apiClient.get<Settings>('/settings')
}
