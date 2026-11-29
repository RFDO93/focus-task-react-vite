import { LOCAL_BACKUP_KEY } from '@core/constants'
import type { LocalBackupSnapshot } from '@core/types'
import type { DataBackup } from '@modules/settings/types'

/** Copia de seguridad guardada en el propio navegador (independiente de la API). */
export const localBackup = {
  read(): LocalBackupSnapshot | null {
    try {
      const raw = localStorage.getItem(LOCAL_BACKUP_KEY)
      if (!raw) return null
      const parsed: unknown = JSON.parse(raw)
      if (typeof parsed !== 'object' || parsed === null || !('savedAt' in parsed) || !('backup' in parsed)) return null
      return parsed as LocalBackupSnapshot
    } catch {
      return null
    }
  },

  /** Lanza un error si no hay espacio suficiente. */
  write(backup: DataBackup): LocalBackupSnapshot {
    const snapshot: LocalBackupSnapshot = { savedAt: new Date().toISOString(), backup }
    localStorage.setItem(LOCAL_BACKUP_KEY, JSON.stringify(snapshot))
    return snapshot
  },
}
