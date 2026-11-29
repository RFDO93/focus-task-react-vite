import type { DataBackup } from '@modules/settings/types'

export interface LocalBackupSnapshot {
  savedAt: string
  backup: DataBackup
}
