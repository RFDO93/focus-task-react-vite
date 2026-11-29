import { cn } from '@core/utils'
import { LIST_THEME_MODE } from '@core/constants'
import { MAP_THEME_MODE_META } from '@modules/settings/constants'
import type { SettingsThemePickerProps } from '@modules/settings/types'
import { ComponentIcon } from '@shared/components'
import { SettingsThemePreview } from './settings-theme-preview'

export function SettingsThemePicker({ value, onValueChange }: SettingsThemePickerProps) {
  return (
    <div role="radiogroup" aria-label="Tema" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {LIST_THEME_MODE.map((theme) => {
        const selected = theme === value
        return (
          <label
            key={theme}
            className={cn(
              'group relative flex cursor-pointer flex-col rounded-xl p-2 text-left transition-all has-focus-visible:ring-[3px] has-focus-visible:ring-focus-ring',
              selected ? 'bg-surface shadow-tier2 ring-2 ring-primary ring-offset-2 ring-offset-surface' : 'bg-surface-muted hover:bg-border',
            )}
          >
            <input
              type="radio"
              name="theme"
              value={theme}
              checked={selected}
              onChange={() => onValueChange(theme)}
              className="sr-only"
            />
            {selected && (
              <span className="absolute top-2.5 right-2.5 z-10 flex size-5 items-center justify-center rounded-full bg-primary text-on-primary shadow-tier1">
                <ComponentIcon name="check" size="xs" />
              </span>
            )}
            <SettingsThemePreview theme={theme} />
            <span className="text-label-lg text-fg">{MAP_THEME_MODE_META[theme].label}</span>
            <span className="text-body-sm text-muted">{MAP_THEME_MODE_META[theme].description}</span>
          </label>
        )
      })}
    </div>
  )
}
