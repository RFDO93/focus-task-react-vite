import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type { ComponentCompactSelectProps } from '@shared/types'
import { ComponentIcon } from './component-icon'

/** Select pequeño (36px) para barras de filtros y opciones en línea. */
export function ComponentCompactSelect({
  options,
  icon = 'expand_more',
  className,
  containerClassName,
  ...props
}: ComponentCompactSelectProps) {
  return (
    <span className={cn('relative inline-flex items-center', containerClassName)}>
      <select
        className={cn(
          'h-9 cursor-pointer appearance-none rounded-lg border border-border bg-surface pr-8 pl-3 text-label-md text-fg',
          'transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-50',
          FOCUS_RING,
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </option>
        ))}
      </select>
      <ComponentIcon name={icon} size="sm" className="pointer-events-none absolute right-2 text-muted" />
    </span>
  )
}
