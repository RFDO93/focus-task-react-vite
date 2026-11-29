import type { ReactNode } from 'react'
import type { AsyncStatus } from './async-status'
import type { UpdateSettingsRequest } from './service-update-settings'
import type { Settings } from './settings'
import type { ResolvedTheme } from './theme'

export interface SettingsContextValue {
  settings: Settings
  status: AsyncStatus
  error: string | null
  resolvedTheme: ResolvedTheme
  /** Actualización optimista; si la API falla se revierte y la promesa se rechaza. */
  update: (changes: UpdateSettingsRequest) => Promise<void>
  /** Vuelve a leer los ajustes de la API. */
  reload: () => Promise<void>
}

export interface SettingsProviderProps {
  children: ReactNode
}
