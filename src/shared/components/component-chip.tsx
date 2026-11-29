import { cn } from '@core/utils'
import { FOCUS_RING } from '@shared/constants'
import type { ComponentChipProps } from '@shared/types'
import { ComponentIcon } from './component-icon'

export function ComponentChip({
  selected,
  appearance = 'solid',
  icon,
  dotClassName,
  count,
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ComponentChipProps) {
  const isSelected = selected === true

  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-lg whitespace-nowrap transition-[background-color,color,box-shadow] duration-150',
        'disabled:pointer-events-none disabled:opacity-50 [&_.icon]:text-base',
        size === 'sm' ? 'h-7 px-2.5 text-label-sm' : 'h-9 px-3 text-label-md',
        !isSelected && 'bg-surface-muted text-muted hover:bg-border hover:text-fg',
        isSelected && appearance === 'solid' && 'bg-primary text-on-primary',
        isSelected && appearance === 'ring' && 'bg-surface text-fg shadow-tier1 ring-2 ring-primary',
        FOCUS_RING,
        className,
      )}
      {...props}
    >
      {dotClassName && <span aria-hidden="true" className={cn('size-2 rounded-full', dotClassName)} />}
      {typeof icon === 'string' ? <ComponentIcon name={icon} /> : icon}
      {children}
      {count !== undefined && (
        <span
          className={cn(
            'rounded-full px-1.5 text-label-sm tabular-nums',
            isSelected && appearance === 'solid' ? 'bg-white/20' : 'bg-border text-muted',
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}
