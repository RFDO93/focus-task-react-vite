import { LIST_ACCENT_COLOR, LIST_THEME_MODE, THEME_STORAGE_KEY } from '@core/constants'
import type { AccentColor, ThemeMode, ThemeSnapshot } from '@core/types'

function isThemeMode(value: unknown): value is ThemeMode {
  return LIST_THEME_MODE.includes(value as ThemeMode)
}

function isAccentColor(value: unknown): value is AccentColor {
  return LIST_ACCENT_COLOR.includes(value as AccentColor)
}

/** Copia local del tema, independiente de la API, para pintar sin parpadeo al arrancar. */
export const themeStorage = {
  read(): Partial<ThemeSnapshot> {
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY)
      if (!raw) return {}
      const parsed: unknown = JSON.parse(raw)
      if (typeof parsed !== 'object' || parsed === null) return {}
      const snapshot: Partial<ThemeSnapshot> = {}
      if ('theme' in parsed && isThemeMode(parsed.theme)) snapshot.theme = parsed.theme
      if ('accent' in parsed && isAccentColor(parsed.accent)) snapshot.accent = parsed.accent
      return snapshot
    } catch {
      return {}
    }
  },

  write(snapshot: ThemeSnapshot): void {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(snapshot))
    } catch {
      // Sin almacenamiento (modo privado, cuota): el tema se aplica igual, solo puede parpadear al recargar.
    }
  },
}
