import { useId } from 'react'
import { cn } from '@core/utils'
import type { ComponentSegmentedControlProps } from '@shared/types'

export function ComponentSegmentedControl<T extends string>({
  options,
  value,
  onValueChange,
  fullWidth = false,
  className,
  ...props
}: ComponentSegmentedControlProps<T>) {
  const name = useId()

  return (
    <div
      role="radiogroup"
      aria-label={props['aria-label']}
      className={cn(
        'inline-flex gap-1 rounded-xl border border-border bg-surface-muted p-1',
        fullWidth && 'flex w-full',
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value
        return (
          <label
            key={option.value}
            className={cn(
              'relative inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 text-label-lg',
              'transition-[background-color,color,box-shadow] duration-150 has-focus-visible:ring-[3px] has-focus-visible:ring-focus-ring',
              '[&_.icon]:text-base',
              fullWidth && 'flex-1',
              selected ? (option.selectedClassName ?? 'bg-surface text-fg shadow-tier1') : 'text-muted hover:text-fg',
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selected}
              onChange={() => onValueChange(option.value)}
              className="sr-only"
            />
            {option.icon}
            {option.label}
            {option.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 text-label-sm tabular-nums',
                  // Relativo al color del texto: se lee sobre el fondo por defecto y sobre `selectedClassName` (p. ej. primario).
                  selected ? 'bg-current/15' : 'bg-border text-muted',
                )}
              >
                {option.count}
              </span>
            )}
          </label>
        )
      })}
    </div>
  )
}
