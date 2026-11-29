import { useState } from 'react'
import { useOnlineStatus } from '@core/hooks/use-online-status'
import { useSettings } from '@core/hooks/use-settings'
import { feedback } from '@core/lib'
import type { UpdateSettingsRequest } from '@core/types'
import { getErrorMessage } from '@core/utils'
import { useToast } from '@shared/hooks'

/** Preferencias de Ajustes: tema, acento e interruptores de notificaciones, sonido y háptica. */
export function useSettingsPage() {
  const toast = useToast()
  const online = useOnlineStatus()
  const { settings, update } = useSettings()
  const [shortcutsOpen, setShortcutsOpen] = useState(false)

  const save = (changes: UpdateSettingsRequest) =>
    update(changes).catch((reason: unknown) => toast({ message: getErrorMessage(reason), tone: 'error' }))

  const onNotificationsChange = async (enabled: boolean) => {
    if (!enabled) return void save({ notifications: false })
    if (!('Notification' in window)) {
      toast({ message: 'Este navegador no admite notificaciones', tone: 'error' })
      return
    }
    const permission = Notification.permission === 'default' ? await Notification.requestPermission() : Notification.permission
    if (permission !== 'granted') {
      toast({ message: 'Permiso de notificaciones denegado en el navegador', tone: 'error', icon: 'notifications_off' })
      return
    }
    void save({ notifications: true })
  }

  const onSoundChange = (enabled: boolean) => {
    if (enabled) feedback.chime()
    void save({ sound: enabled })
  }

  const onHapticsChange = (enabled: boolean) => {
    if (enabled && !feedback.vibrate(20)) {
      toast({ message: 'La vibración no está disponible en este dispositivo', icon: 'vibration' })
    }
    void save({ haptics: enabled })
  }

  return {
    settings,
    online,
    engineLabel: 'API remota',
    onThemeChange: (theme: typeof settings.theme) => void save({ theme }),
    onAccentChange: (accent: typeof settings.accent) => void save({ accent }),
    onAutoCleanChange: (autoClean: boolean) => void save({ autoClean }),
    onNotificationsChange: (enabled: boolean) => void onNotificationsChange(enabled),
    onSoundChange,
    onHapticsChange,
    shortcutsOpen,
    openShortcuts: () => setShortcutsOpen(true),
    closeShortcuts: () => setShortcutsOpen(false),
  }
}
