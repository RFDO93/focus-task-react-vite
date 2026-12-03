import { useId } from 'react'
import type { KeyboardEvent } from 'react'
import { cn } from '@core/utils'
import { LIST_CATEGORY_ICON, MAP_CATEGORY_COLOR_CLASSES } from '@modules/categories/constants'
import type { CategoryIconPickerProps } from '@modules/categories/types'
import { getRovingIndex } from '@modules/categories/utils'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

const OPTIONS = [{ name: null, label: 'Sin icono' }, ...LIST_CATEGORY_ICON]

/** Radiogroup de iconos (el primero es «Sin icono»); flechas para moverse. */
export function CategoryIconPicker({ value, color, onValueChange }: CategoryIconPickerProps) {
  const labelId = useId()
  const current = Math.max(0, OPTIONS.findIndex((option) => option.name === value))

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = getRovingIndex(event.key, current, OPTIONS.length)
    if (next === null) return
    event.preventDefault()
    onValueChange(OPTIONS[next].name)
    event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus()
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-label-md text-fg">
        Icono
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        onKeyDown={onKeyDown}
        className="grid grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] gap-1.5"
      >
        {OPTIONS.map((option, index) => {
          const checked = index === current
          return (
            <button
              key={option.name ?? 'none'}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={option.name ? `Icono ${option.label.toLowerCase()}` : option.label}
              title={option.label}
              tabIndex={checked ? 0 : -1}
              onClick={() => onValueChange(option.name)}
              className={cn(
                'flex size-10 items-center justify-center rounded-xl transition-colors',
                checked
                  ? cn(MAP_CATEGORY_COLOR_CLASSES[color].iconBg, 'ring-2 ring-primary')
                  : 'bg-surface-muted text-muted hover:text-fg',
                FOCUS_RING,
              )}
            >
              <ComponentIcon name={option.name ?? 'block'} size="sm" />
            </button>
          )
        })}
      </div>
    </div>
  )
}
