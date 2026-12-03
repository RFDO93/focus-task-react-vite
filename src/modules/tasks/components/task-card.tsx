import { useId } from 'react'
import { cn } from '@core/utils'
import { CategoryBadge } from '@modules/categories/components'
import type { TaskCardProps } from '@modules/tasks/types'
import { ComponentCard, ComponentCheckbox } from '@shared/components'
import { PriorityIndicator } from './priority-indicator'

export function TaskCard({
  title,
  description,
  categories = [],
  priority,
  meta,
  completed,
  onCompletedChange,
  actions,
  clampDescription = false,
  className,
  ...props
}: TaskCardProps) {
  const titleId = useId()
  const hasMeta = Boolean(categories.length > 0 || priority || meta)

  return (
    <ComponentCard interactive padding="none" className={cn('p-4 md:p-5', className)}>
      <article aria-labelledby={titleId} className="flex items-start gap-3" {...props}>
        <div className="pt-0.5">
          <ComponentCheckbox
            checked={completed}
            onChange={(e) => onCompletedChange(e.target.checked)}
            aria-labelledby={titleId}
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <div className="flex flex-col gap-0.5">
            <h3
              id={titleId}
              className={cn(
                'text-body-lg transition-colors duration-200',
                completed ? 'font-normal text-subtle line-through' : 'font-semibold text-fg',
              )}
            >
              {title}
            </h3>
            {description && (
              <p
                className={cn('text-body-md', completed ? 'text-subtle' : 'text-muted', clampDescription && 'line-clamp-1')}
                title={clampDescription ? description : undefined}
              >
                {description}
              </p>
            )}
          </div>

          {hasMeta && (
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((categoryId) => (
                <CategoryBadge key={categoryId} categoryId={categoryId} />
              ))}
              {priority && <PriorityIndicator priority={priority} appearance="badge" />}
              {meta && (
                <span className="inline-flex items-center gap-1 text-body-sm text-muted tabular-nums [&_svg]:size-3.5 [&_.icon]:text-sm">
                  {meta}
                </span>
              )}
            </div>
          )}
        </div>

        {actions && <div className="-mt-1 -mr-1 shrink-0">{actions}</div>}
      </article>
    </ComponentCard>
  )
}
