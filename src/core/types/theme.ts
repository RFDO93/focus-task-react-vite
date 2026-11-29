import type { AccentColor, ThemeMode } from './settings'

/** Tema efectivo tras resolver `auto` con la preferencia del sistema. */
export type ResolvedTheme = 'light' | 'dark'

/** Copia mínima del tema que lee el script inline de `index.html` antes del primer render. */
export interface ThemeSnapshot {
  theme: ThemeMode
  accent: AccentColor
}
