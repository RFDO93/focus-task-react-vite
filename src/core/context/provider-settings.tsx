import { useMemo } from 'react'
import { useSettingsState } from '@core/hooks/use-settings-state'
import { useTheme } from '@core/hooks/use-theme'
import type { SettingsContextValue, SettingsProviderProps } from '@core/types'
import { SettingsContext } from './context-settings'

export function SettingsProvider({ children }: SettingsProviderProps) {
  const { settings, status, error, update, reload } = useSettingsState()
  const resolvedTheme = useTheme(settings.theme, settings.accent)

  const value = useMemo<SettingsContextValue>(
    () => ({ settings, status, error, resolvedTheme, update, reload }),
    [settings, status, error, resolvedTheme, update, reload],
  )

  return <SettingsContext value={value}>{children}</SettingsContext>
}
