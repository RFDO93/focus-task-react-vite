import { useContext } from 'react'
import { SettingsContext } from '@core/context/context-settings'
import type { SettingsContextValue } from '@core/types'

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings debe usarse dentro de <SettingsProvider>')
  return ctx
}
