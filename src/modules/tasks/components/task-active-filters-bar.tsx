import { cn } from '@core/utils'
import { UNCATEGORIZED } from '@modules/categories/constants'
import { useCategories } from '@modules/categories/hooks'
import { MAP_PRIORITY_LABEL, MAP_TASK_STATUS_FILTER_LABEL } from '@modules/tasks/constants'
import type { TaskActiveFiltersBarProps } from '@modules/tasks/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

const LINK_BUTTON = cn('shrink-0 rounded text-label-sm text-primary hover:underline', FOCUS_RING)

export function TaskActiveFiltersBar({ filters, onReset, onClearCategory }: TaskActiveFiltersBarProps) {
  const { byId, isLoading } = useCategories()
  const category = filters.category
  const isMissingCategory = category !== null && category !== UNCATEGORIZED.id && !isLoading && !byId.has(category)
  const categoryLabel =
    category === null
      ? null
      : category === UNCATEGORIZED.id
        ? UNCATEGORIZED.label
        : (byId.get(category)?.name ?? (isLoading ? '…' : 'Categoría eliminada'))

  const parts = [
    filters.archived ? 'Archivadas' : filters.status !== 'all' ? MAP_TASK_STATUS_FILTER_LABEL[filters.status] : null,
    categoryLabel,
    filters.priority ? `Prioridad ${MAP_PRIORITY_LABEL[filters.priority].toLowerCase()}` : null,
    filters.q.trim() ? `«${filters.q.trim()}»` : null,
  ].filter(Boolean)

  return (
    <div role="status" className="flex items-center justify-between gap-2 rounded-xl bg-primary-soft px-4 py-2">
      <span className="flex min-w-0 items-center gap-2 text-label-sm text-primary">
        <ComponentIcon name="tune" size="sm" />
        <span className="truncate">Filtros aplicados: {parts.join(' · ')}</span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {isMissingCategory && (
          <button type="button" onClick={onClearCategory} className={LINK_BUTTON}>
            Quitar categoría
          </button>
        )}
        <button type="button" onClick={onReset} className={LINK_BUTTON}>
          Restablecer todos
        </button>
      </span>
    </div>
  )
}
