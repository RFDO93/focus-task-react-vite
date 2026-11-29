import { formatBytes } from '@core/utils'
import type { SettingsPwaSectionProps } from '@modules/settings/types'
import { ComponentButton, ComponentIcon } from '@shared/components'
import { SettingsSection } from './settings-section'
import { SettingsToggleRow } from './settings-toggle-row'

export function SettingsPwaSection({
  isInstalled,
  canInstall,
  storage,
  isChecking,
  notifications,
  sound,
  haptics,
  onInstall,
  onCheckUpdates,
  onNotificationsChange,
  onSoundChange,
  onHapticsChange,
}: SettingsPwaSectionProps) {
  return (
    <SettingsSection icon="devices" title="PWA & Ergonomía" description="Rendimiento en tu dispositivo">
      <div className="flex flex-col gap-2 rounded-xl bg-gradient-to-br from-surface-muted to-primary-soft p-4">
        <div className="flex items-center justify-between">
          <span className="text-label-sm tracking-wider text-success uppercase">Estado PWA</span>
          <span className="flex items-center gap-1 rounded-full bg-surface px-2 py-0.5 text-label-sm text-fg">
            <ComponentIcon name={isInstalled ? 'offline_pin' : 'language'} size="xs" />
            {isInstalled ? 'Instalada' : 'En el navegador'}
          </span>
        </div>
        <div className="flex flex-col">
          <span className="text-label-lg text-fg">{isInstalled ? 'FocusTask en tu equipo' : 'FocusTask en la web'}</span>
          <span className="text-body-sm text-muted">
            {isInstalled ? 'Ejecutándose como app independiente' : canInstall ? 'Puedes instalarla como app' : 'Instalable cuando el navegador lo permita'}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between rounded-lg bg-surface/70 p-2 backdrop-blur-md">
          <span className="flex items-center gap-1 text-label-sm text-fg">
            <ComponentIcon name="cloud_sync" size="sm" className="text-primary" /> Almacenamiento local
          </span>
          <span className="text-label-sm text-subtle">
            {storage.usage === null ? 'No disponible' : `${formatBytes(storage.usage)} en uso`}
          </span>
        </div>
        {canInstall && (
          <ComponentButton size="sm" fullWidth leftIcon={<ComponentIcon name="install_desktop" />} onClick={onInstall}>
            Instalar app
          </ComponentButton>
        )}
        <ComponentButton
          size="sm"
          fullWidth
          variant={canInstall ? 'secondary' : 'primary'}
          leftIcon={<ComponentIcon name="sync" />}
          onClick={onCheckUpdates}
          loading={isChecking}
        >
          Comprobar actualizaciones
        </ComponentButton>
      </div>

      <div className="flex flex-col gap-2">
        <SettingsToggleRow
          compact
          icon="notifications_active"
          label="Notificaciones push"
          description="Avisos de tareas del día"
          checked={notifications}
          onCheckedChange={onNotificationsChange}
        />
        <SettingsToggleRow
          compact
          icon="volume_up"
          label="Sonido de completado"
          description="Chime nórdico sutil"
          checked={sound}
          onCheckedChange={onSoundChange}
        />
        <SettingsToggleRow
          compact
          icon="vibration"
          label="Respuesta háptica"
          description="Microvibración al pulsar"
          checked={haptics}
          onCheckedChange={onHapticsChange}
        />
      </div>
    </SettingsSection>
  )
}
