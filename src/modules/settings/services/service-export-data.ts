import { apiClient } from '@core/lib'
import type { DataBackup } from '@modules/settings/types'

/** GET /data/export */
export function exportData(): Promise<DataBackup> {
  return apiClient.get<DataBackup>('/data/export')
}
