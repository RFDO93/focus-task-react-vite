import { cn } from '@core/utils'
import type { ComponentEmptyStateProps } from '@shared/types'
import { ComponentIcon } from './component-icon'

export function ComponentEmptyState({
  icon = 'spa',
  title,
  description,
  action,
  layout = 'block',
  className,
}: ComponentEmptyStateProps) {
  if (layout === 'inline') {
    return (
      <div className={cn('flex items-center justify-center gap-2 py-6 text-body-md text-muted', className)}>
        <ComponentIcon name={icon} className="text-success" />
        <span>{title}</span>
      </div>
    )
  }

  return (
    <div className={cn('flex flex-col items-center gap-3 px-6 py-12 text-center', className)}>
      <span className="flex size-14 items-center justify-center rounded-full bg-primary-soft text-primary">
        <ComponentIcon name={icon} size="lg" />
      </span>
      <div className="flex max-w-sm flex-col gap-1">
        <h3 className="text-headline-sm text-fg">{title}</h3>
        {description && <p className="text-body-md text-muted">{description}</p>}
      </div>
      {action && <div className="mt-2">{action}</div>}
    </div>
  )
}
