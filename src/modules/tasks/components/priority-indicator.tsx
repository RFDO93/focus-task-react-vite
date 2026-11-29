import { cn } from '@core/utils'
import { MAP_PRIORITY_LABEL } from '@modules/tasks/constants'
import type { Priority, PriorityIndicatorProps } from '@modules/tasks/types'

const DOT_CLASSES: Record<Priority, string> = {
  high: 'bg-priority-high',
  medium: 'bg-priority-medium',
  low: 'bg-priority-low',
}

const BADGE_CLASSES: Record<Priority, string> = {
  high: 'bg-priority-high-bg text-priority-high-text',
  medium: 'bg-priority-medium-bg text-priority-medium-text',
  low: 'bg-priority-low-bg text-priority-low-text',
}

export function PriorityIndicator({
  priority,
  appearance = 'dot',
  showLabel = true,
  className,
  ...props
}: PriorityIndicatorProps) {
  const label = MAP_PRIORITY_LABEL[priority]

  if (appearance === 'badge') {
    return (
      <span
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-label-sm whitespace-nowrap',
          BADGE_CLASSES[priority],
          className,
        )}
        {...props}
      >
        <span aria-hidden="true" className={cn('size-1.5 rounded-full', DOT_CLASSES[priority])} />
        {label}
      </span>
    )
  }

  return (
    <span
      className={cn('inline-flex items-center gap-1.5 text-label-sm text-muted', className)}
      {...(showLabel ? {} : { role: 'img', 'aria-label': `Prioridad ${label.toLowerCase()}` })}
      {...props}
    >
      <span aria-hidden="true" className={cn('size-1.5 rounded-full', DOT_CLASSES[priority])} />
      {showLabel && label}
    </span>
  )
}
