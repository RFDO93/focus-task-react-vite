import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNow } from '@core/hooks/use-now'
import { useSettings } from '@core/hooks/use-settings'
import { downloadFile, localBackup } from '@core/lib'
import { getErrorMessage } from '@core/utils'
import { useCategories } from '@modules/categories/hooks'
import { exportData, importData, resetData } from '@modules/settings/services'
import type { DataBackup, SettingsDataAction } from '@modules/settings/types'
import { buildBackupFilename, parseDataBackup, tasksToCsv } from '@modules/settings/utils'
import { useTasks } from '@modules/tasks/hooks'
import { useToast } from '@shared/hooks'

/** Exportar, importar, copia local y restablecer. Tras importar o borrar se recargan tareas, categorías y ajustes. */
export function useDataManagement() {
  const toast = useToast()
  const now = useNow()
  const { reload: reloadTasks } = useTasks()
  const { byId: categoriesById, reload: reloadCategories } = useCategories()
  const { reload: reloadSettings } = useSettings()
  const [busyAction, setBusyAction] = useState<SettingsDataAction | null>(null)
  const [localSnapshot, setLocalSnapshot] = useState(() => localBackup.read())
  const [resetOpen, setResetOpen] = useState(false)

  const run = async (action: SettingsDataAction, task: () => Promise<void>) => {
    setBusyAction(action)
    try {
      await task()
    } catch (reason) {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setBusyAction(null)
    }
  }

  const refreshAll = () => Promise.all([reloadTasks(), reloadCategories(), reloadSettings()])

  const restore = async (backup: DataBackup) => {
    const result = await importData(backup)
    await refreshAll()
    toast({
      message:
        result.imported === 0
          ? `No había tareas nuevas (${result.skipped} ya existían)`
          : `${result.imported} ${result.imported === 1 ? 'tarea importada' : 'tareas importadas'}${result.skipped ? `, ${result.skipped} ya existían` : ''}`,
      tone: 'success',
      icon: 'file_upload',
    })
  }

  const onExportJson = () =>
    void run('export-json', async () => {
      const backup = await exportData()
      downloadFile(buildBackupFilename('json'), JSON.stringify(backup, null, 2), 'application/json')
      toast({ message: `Copia exportada (${backup.tasks.length} tareas)`, tone: 'success', icon: 'file_download' })
    })

  const onExportCsv = () =>
    void run('export-csv', async () => {
      const backup = await exportData()
      // Las categorías de la copia son las del momento de exportar; si no vienen (v1), las de la caché.
      const names = backup.categories ? new Map(backup.categories.map((category) => [category.id, category])) : categoriesById
      downloadFile(buildBackupFilename('csv'), tasksToCsv(backup.tasks, names), 'text/csv;charset=utf-8')
      toast({ message: `CSV exportado (${backup.tasks.length} tareas)`, tone: 'success', icon: 'file_download' })
    })

  const onImportFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = '' // permite volver a elegir el mismo archivo
    if (!file) return
    void run('import', async () => restore(parseDataBackup(await file.text())))
  }

  const onSaveLocal = () =>
    void run('save-local', async () => {
      try {
        setLocalSnapshot(localBackup.write(await exportData()))
      } catch (reason) {
        if (reason instanceof DOMException) {
          throw new Error('No hay espacio suficiente en el navegador para la copia', { cause: reason })
        }
        throw reason
      }
      toast({ message: 'Copia local guardada en este navegador', tone: 'success', icon: 'save' })
    })

  const onRestoreLocal = () => {
    if (!localSnapshot) return
    void run('restore-local', () => restore(localSnapshot.backup))
  }

  const onConfirmReset = () =>
    void run('reset', async () => {
      await resetData()
      await refreshAll()
      setResetOpen(false)
      toast({ message: 'Datos restablecidos. Tu copia local se conserva.', icon: 'delete_forever' })
    })

  return {
    now,
    busyAction,
    localSnapshot,
    onExportJson,
    onExportCsv,
    onImportFile,
    onSaveLocal,
    onRestoreLocal,
    resetOpen,
    openReset: () => setResetOpen(true),
    closeReset: () => setResetOpen(false),
    onConfirmReset,
  }
}
