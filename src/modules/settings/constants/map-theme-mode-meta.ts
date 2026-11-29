import type { ThemeMode } from '@core/types'
import type { SettingsOptionMeta } from '@modules/settings/types'

export const MAP_THEME_MODE_META: Record<ThemeMode, SettingsOptionMeta> = {
  light: { label: 'Modo Claro', description: 'Nordic Pure Light' },
  dark: { label: 'Modo Oscuro', description: 'Contraste nocturno' },
  auto: { label: 'Automático', description: 'Sincroniza con el sistema' },
}
