import { cn } from '@core/utils'
import { LIST_ACCENT_COLOR } from '@core/constants'
import { MAP_ACCENT_COLOR_LABEL, MAP_ACCENT_COLOR_SWATCH } from '@modules/settings/constants'
import type { SettingsAccentPickerProps } from '@modules/settings/types'
import { ComponentIcon } from '@shared/components'

export function SettingsAccentPicker({ value, onValueChange }: SettingsAccentPickerProps) {
  return (
    <div className="flex flex-col justify-between gap-4 rounded-xl bg-surface-muted p-4 sm:flex-row sm:items-center">
      <div className="flex flex-col">
        <span className="text-label-lg text-fg">Tinte cromático preferente</span>
        <span className="text-body-sm text-muted">Acento aplicado a checkboxes, etiquetas activas y botones focales</span>
      </div>
      <div role="radiogroup" aria-label="Color de acento" className="flex items-center gap-3">
        {LIST_ACCENT_COLOR.map((accent) => (
          <label
            key={accent}
            title={MAP_ACCENT_COLOR_LABEL[accent]}
            className={cn(
              'relative flex size-8 cursor-pointer items-center justify-center rounded-full text-white shadow-tier1 transition-transform hover:scale-110',
              'has-focus-visible:ring-[3px] has-focus-visible:ring-focus-ring',
              accent === value && 'ring-2 ring-fg/20 ring-offset-2 ring-offset-surface-muted',
              MAP_ACCENT_COLOR_SWATCH[accent],
            )}
          >
            <input
              type="radio"
              name="accent"
              value={accent}
              checked={accent === value}
              onChange={() => onValueChange(accent)}
              aria-label={MAP_ACCENT_COLOR_LABEL[accent]}
              className="sr-only"
            />
            {accent === value && <ComponentIcon name="done" size="sm" />}
          </label>
        ))}
      </div>
    </div>
  )
}
