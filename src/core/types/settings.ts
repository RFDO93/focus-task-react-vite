export type ThemeMode = 'light' | 'dark' | 'auto'

export type AccentColor = 'indigo' | 'emerald' | 'violet' | 'ocean'

export interface Settings {
  theme: ThemeMode
  accent: AccentColor
  notifications: boolean
  sound: boolean
  haptics: boolean
  /** Archivar y depurar tareas completadas tras 30 días. */
  autoClean: boolean
}
