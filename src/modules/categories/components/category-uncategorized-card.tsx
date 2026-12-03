import { Link } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { cn } from '@core/utils'
import { UNCATEGORIZED } from '@modules/categories/constants'
import type { CategoryUncategorizedCardProps } from '@modules/categories/types'
import { formatTaskCount } from '@modules/categories/utils'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

/** Acceso a las tareas sin categoría (borde discontinuo, sin acciones). */
export function CategoryUncategorizedCard({ taskCount }: CategoryUncategorizedCardProps) {
  return (
    <Link
      to={`${MAP_ROUTE_PATH.TASKS}?categoria=${UNCATEGORIZED.id}`}
      className={cn(
        'flex items-center gap-3 rounded-2xl border-2 border-dashed border-border-strong p-3 transition-colors hover:bg-surface-muted sm:p-4',
        FOCUS_RING,
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-border-strong text-subtle">
        <ComponentIcon name="label_off" size="sm" />
      </span>
      <span className="flex min-w-0 flex-col sm:gap-0.5">
        <span className="truncate text-body-lg font-semibold text-fg">{UNCATEGORIZED.label}</span>
        <span className="text-body-sm text-muted tabular-nums">{formatTaskCount(taskCount)}</span>
      </span>
    </Link>
  )
}
