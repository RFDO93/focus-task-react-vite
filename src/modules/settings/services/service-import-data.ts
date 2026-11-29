import { apiClient } from '@core/lib'
import type { DataBackup, ImportDataResult } from '@modules/settings/types'

/** POST /data/import */
export function importData(backup: DataBackup): Promise<ImportDataResult> {
  return apiClient.post<ImportDataResult>('/data/import', backup)
}
