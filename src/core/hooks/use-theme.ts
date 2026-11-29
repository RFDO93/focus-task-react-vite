import { useEffect } from 'react'
import { themeStorage } from '@core/lib'
import type { AccentColor, ResolvedTheme, ThemeMode } from '@core/types'
import { usePrefersDark } from './use-prefers-dark'

/**
 * Aplica el tema y el acento en `<html>` (`.dark` y `data-accent`) y guarda la copia local
 * que lee el script inline de `index.html`. Devuelve el tema efectivo.
 */
export function useTheme(theme: ThemeMode, accent: AccentColor): ResolvedTheme {
  const prefersDark = usePrefersDark()
  const resolvedTheme: ResolvedTheme = theme === 'dark' || (theme === 'auto' && prefersDark) ? 'dark' : 'light'

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
    root.dataset.accent = accent
  }, [resolvedTheme, accent])

  useEffect(() => {
    themeStorage.write({ theme, accent })
  }, [theme, accent])

  return resolvedTheme
}
