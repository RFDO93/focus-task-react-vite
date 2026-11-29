import type { AsyncStatus } from './async-status'
import type { Settings } from './settings'

/** Estado interno de `useSettingsState`: los ajustes de un usuario concreto. */
export interface SettingsState {
  /** Usuario al que pertenecen estos ajustes (`null` = sin sesión). */
  userId: string | null
  settings: Settings
  status: AsyncStatus
  error: string | null
}
