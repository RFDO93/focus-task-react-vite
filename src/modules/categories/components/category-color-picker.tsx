import { useId } from 'react'
import type { KeyboardEvent } from 'react'
import { cn } from '@core/utils'
import { LIST_CATEGORY_COLOR, MAP_CATEGORY_COLOR_CLASSES, MAP_CATEGORY_COLOR_LABEL } from '@modules/categories/constants'
import type { CategoryColorPickerProps } from '@modules/categories/types'
import { getRovingIndex } from '@modules/categories/utils'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

/** Radiogroup de las 8 muestras de color; flechas para moverse. */
export function CategoryColorPicker({ value, onValueChange }: CategoryColorPickerProps) {
  const labelId = useId()
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = getRovingIndex(event.key, LIST_CATEGORY_COLOR.indexOf(value), LIST_CATEGORY_COLOR.length)
    if (next === null) return
    event.preventDefault()
    onValueChange(LIST_CATEGORY_COLOR[next])
    event.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]')[next]?.focus()
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={labelId} className="text-label-md text-fg">
        Color
      </span>
      <div role="radiogroup" aria-labelledby={labelId} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {LIST_CATEGORY_COLOR.map((color) => {
          const checked = color === value
          return (
            <button
              key={color}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-label={MAP_CATEGORY_COLOR_LABEL[color]}
              title={MAP_CATEGORY_COLOR_LABEL[color]}
              tabIndex={checked ? 0 : -1}
              onClick={() => onValueChange(color)}
              className={cn(
                'flex size-9 items-center justify-center rounded-full ring-offset-2 ring-offset-surface transition-shadow',
                MAP_CATEGORY_COLOR_CLASSES[color].swatch,
                checked && 'ring-2 ring-fg',
                FOCUS_RING,
              )}
            >
              {checked && <ComponentIcon name="check" size="sm" className="text-surface" />}
            </button>
          )
        })}
      </div>
    </div>
  )
}
