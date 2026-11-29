import { MAP_CATEGORY_LABEL, MAP_PRIORITY_LABEL, MAP_TASK_STATUS_FILTER_LABEL } from '@modules/tasks/constants'
import type { TaskActiveFiltersBarProps } from '@modules/tasks/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'
import { cn } from '@core/utils'

export function TaskActiveFiltersBar({ filters, onReset }: TaskActiveFiltersBarProps) {
  const parts = [
    filters.archived ? 'Archivadas' : filters.status !== 'all' ? MAP_TASK_STATUS_FILTER_LABEL[filters.status] : null,
    filters.category ? MAP_CATEGORY_LABEL[filters.category] : null,
    filters.priority ? `Prioridad ${MAP_PRIORITY_LABEL[filters.priority].toLowerCase()}` : null,
    filters.q.trim() ? `«${filters.q.trim()}»` : null,
  ].filter(Boolean)

  return (
    <div role="status" className="flex items-center justify-between gap-2 rounded-xl bg-primary-soft px-4 py-2">
      <span className="flex min-w-0 items-center gap-2 text-label-sm text-primary">
        <ComponentIcon name="tune" size="sm" />
        <span className="truncate">Filtros aplicados: {parts.join(' · ')}</span>
      </span>
      <button
        type="button"
        onClick={onReset}
        className={cn('shrink-0 rounded text-label-sm text-primary hover:underline', FOCUS_RING)}
      >
        Restablecer todos
      </button>
    </div>
  )
}
