import { cn, formatRelativeTime } from '@core/utils'
import type { SettingsDataSectionProps } from '@modules/settings/types'
import { ComponentButton, ComponentIcon, ComponentSpinner } from '@shared/components'
import { SettingsActionCard } from './settings-action-card'
import { SettingsSection } from './settings-section'
import { SettingsToggleRow } from './settings-toggle-row'

export function SettingsDataSection({
  autoClean,
  onAutoCleanChange,
  busyAction,
  localSnapshot,
  now,
  onExportJson,
  onExportCsv,
  onImportFile,
  onSaveLocal,
  onRestoreLocal,
  onResetClick,
}: SettingsDataSectionProps) {
  const busy = busyAction !== null

  return (
    <SettingsSection
      icon="database"
      title="Gestión de Datos y Copias"
      description="Tus datos no salen de tu navegador ni viajan a servidores ajenos"
      aside={<ComponentIcon name="verified_user" label="Datos privados" className="text-success" />}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SettingsActionCard
          icon="file_download"
          iconClassName="text-primary"
          title="Exportar Tareas"
          description="Archivo JSON completo o formato CSV compatible"
        >
          <ComponentButton size="sm" variant="secondary" onClick={onExportJson} disabled={busy} loading={busyAction === 'export-json'}>
            JSON
          </ComponentButton>
          <ComponentButton size="sm" variant="secondary" onClick={onExportCsv} disabled={busy} loading={busyAction === 'export-csv'}>
            CSV
          </ComponentButton>
        </SettingsActionCard>

        <SettingsActionCard
          icon="file_upload"
          iconClassName="text-success"
          title="Importar Copia"
          description="Restaura un backup previo sin duplicar tareas"
        >
          {/* Input de archivo real dentro de un label con aspecto de botón: accesible con teclado y sin refs. */}
          <label
            className={cn(
              'inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-border px-3.5 text-label-md text-fg transition-colors hover:bg-surface-muted',
              'has-focus-visible:ring-[3px] has-focus-visible:ring-focus-ring',
              busy && 'pointer-events-none opacity-50',
            )}
          >
            <input type="file" accept="application/json,.json" onChange={onImportFile} disabled={busy} className="sr-only" />
            {busyAction === 'import' ? <ComponentSpinner /> : <ComponentIcon name="upload_file" size="sm" />}
            Elegir archivo…
          </label>
        </SettingsActionCard>

        <SettingsActionCard
          icon="save"
          iconClassName="text-priority-medium"
          title="Backup Local"
          description={
            localSnapshot
              ? `Última copia ${formatRelativeTime(localSnapshot.savedAt, now)} (${localSnapshot.backup.tasks.length} tareas)`
              : 'Snapshot instantáneo guardado en este navegador'
          }
        >
          <ComponentButton size="sm" variant="secondary" onClick={onSaveLocal} disabled={busy} loading={busyAction === 'save-local'}>
            Guardar ahora
          </ComponentButton>
          {localSnapshot && (
            <ComponentButton size="sm" variant="ghost" onClick={onRestoreLocal} disabled={busy} loading={busyAction === 'restore-local'}>
              Restaurar
            </ComponentButton>
          )}
        </SettingsActionCard>
      </div>

      <SettingsToggleRow
        icon="history_toggle_off"
        label="Limpieza automática mensual"
        description="Archivar y depurar automáticamente tareas completadas tras 30 días"
        checked={autoClean}
        onCheckedChange={onAutoCleanChange}
      />

      <div className="flex flex-col justify-between gap-4 rounded-xl bg-priority-high-bg p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2">
          <ComponentIcon name="warning" className="mt-0.5 text-danger" />
          <div className="flex flex-col">
            <span className="text-label-lg text-danger">Restablecer almacenamiento</span>
            <span className="text-body-sm text-muted">Elimina todas las tareas y vuelve a los ajustes por defecto.</span>
          </div>
        </div>
        <ComponentButton variant="danger" size="sm" leftIcon={<ComponentIcon name="delete_forever" />} onClick={onResetClick} disabled={busy}>
          Restablecer Todo
        </ComponentButton>
      </div>
    </SettingsSection>
  )
}
