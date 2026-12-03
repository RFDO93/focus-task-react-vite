import { cn } from '@core/utils'
import type { ComponentBadgeProps, ComponentBadgeTone } from '@shared/types'

const TONE_CLASSES: Record<ComponentBadgeTone, string> = {
  neutral: 'bg-surface-muted text-muted',
  primary: 'bg-primary-soft text-primary',
  success: 'bg-cat-emerald-bg text-cat-emerald-text',
  warning: 'bg-priority-medium-bg text-priority-medium-text',
}

/** Pill genérica. Los colores por categoría viven en `modules/tasks` (CategoryBadge). */
export function ComponentBadge({ tone = 'neutral', className, ...props }: ComponentBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-label-sm whitespace-nowrap',
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    />
  )
}
