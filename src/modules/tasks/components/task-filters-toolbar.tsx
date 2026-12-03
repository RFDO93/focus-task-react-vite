import { cn } from '@core/utils'
import { MAP_CATEGORY_COLOR_CLASSES, UNCATEGORIZED } from '@modules/categories/constants'
import { useCategories } from '@modules/categories/hooks'
import {
  LIST_PRIORITY,
  LIST_TASK_SORT,
  LIST_TASK_STATUS_FILTER,
  MAP_PRIORITY_LABEL,
  MAP_TASK_SORT_LABEL,
  MAP_TASK_STATUS_FILTER_LABEL,
} from '@modules/tasks/constants'
import type { Priority, TaskFiltersToolbarProps, TaskSort } from '@modules/tasks/types'
import { ComponentChip, ComponentCompactSelect, ComponentIcon, ComponentKbd } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

const PRIORITY_OPTIONS = [
  { value: '', label: 'Prioridad: Todas' },
  ...LIST_PRIORITY.map((priority) => ({ value: priority, label: MAP_PRIORITY_LABEL[priority] })),
]
const SORT_OPTIONS = LIST_TASK_SORT.map((sort) => ({ value: sort, label: MAP_TASK_SORT_LABEL[sort] }))

export function TaskFiltersToolbar({
  filters,
  counts,
  archivedCount,
  searchValue,
  searchRef,
  onSearchChange,
  onSearchClear,
  onStatusChange,
  onCategoryChange,
  onPriorityChange,
  onSortChange,
  onArchivedChange,
}: TaskFiltersToolbarProps) {
  const { categories } = useCategories()

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-surface p-4 shadow-tier1">
      <div className="flex flex-col items-stretch justify-between gap-4 lg:flex-row lg:items-center">
        <div role="group" aria-label="Estado" className="-mx-1 -my-1 flex items-center gap-1.5 overflow-x-auto p-1">
          {LIST_TASK_STATUS_FILTER.map((status) => (
            <ComponentChip
              key={status}
              selected={!filters.archived && filters.status === status}
              count={status === 'all' ? undefined : counts[status]}
              dotClassName={status === 'overdue' && counts.overdue > 0 ? 'bg-danger' : undefined}
              onClick={() => onStatusChange(status)}
              className="rounded-full"
            >
              {MAP_TASK_STATUS_FILTER_LABEL[status]}
            </ComponentChip>
          ))}
        </div>

        <div className="flex h-10 min-w-60 items-center gap-2 rounded-xl bg-surface-muted px-3 focus-within:ring-[3px] focus-within:ring-focus-ring lg:w-72">
          <ComponentIcon name="filter_alt" size="sm" className="text-subtle" />
          <input
            ref={searchRef}
            type="search"
            aria-label="Filtrar por palabra clave"
            aria-keyshortcuts="/"
            placeholder="Filtrar por palabra clave…"
            value={searchValue}
            onChange={onSearchChange}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && searchValue) {
                event.preventDefault()
                onSearchClear()
              }
            }}
            className="w-full bg-transparent text-body-sm text-fg outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
          />
          {searchValue ? (
            <button
              type="button"
              aria-label="Limpiar búsqueda"
              onClick={onSearchClear}
              className={cn('flex rounded-full text-subtle hover:text-fg', FOCUS_RING)}
            >
              <ComponentIcon name="cancel" size="sm" />
            </button>
          ) : (
            <ComponentKbd aria-hidden>/</ComponentKbd>
          )}
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div role="group" aria-label="Categoría" className="-mx-1 -my-1 flex items-center gap-1.5 overflow-x-auto p-1">
          <span className="mr-1 text-label-sm text-subtle select-none">Etiquetas:</span>
          <ComponentChip size="sm" appearance="ring" selected={filters.category === null} onClick={() => onCategoryChange(null)}>
            Todas
          </ComponentChip>
          {categories.map((category) => (
            <ComponentChip
              key={category.id}
              size="sm"
              appearance="ring"
              selected={filters.category === category.id}
              dotClassName={MAP_CATEGORY_COLOR_CLASSES[category.color].dot}
              onClick={() => onCategoryChange(filters.category === category.id ? null : category.id)}
            >
              {category.name}
            </ComponentChip>
          ))}
          <ComponentChip
            size="sm"
            appearance="ring"
            icon="label_off"
            selected={filters.category === UNCATEGORIZED.id}
            onClick={() => onCategoryChange(filters.category === UNCATEGORIZED.id ? null : UNCATEGORIZED.id)}
          >
            {UNCATEGORIZED.label}
          </ComponentChip>
          <ComponentChip
            size="sm"
            appearance="ring"
            icon="inventory_2"
            selected={filters.archived}
            count={archivedCount}
            onClick={() => onArchivedChange(!filters.archived)}
          >
            Archivadas
          </ComponentChip>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 md:flex md:w-auto md:items-center">
          <ComponentCompactSelect
            aria-label="Filtrar por prioridad"
            icon="unfold_more"
            options={PRIORITY_OPTIONS}
            containerClassName="min-w-0"
            className="w-full"
            value={filters.priority ?? ''}
            onChange={(event) => onPriorityChange((event.target.value || null) as Priority | null)}
          />
          <ComponentCompactSelect
            aria-label="Ordenar tareas"
            icon="sort"
            options={SORT_OPTIONS}
            containerClassName="min-w-0"
            className="w-full"
            value={filters.sort}
            onChange={(event) => onSortChange(event.target.value as TaskSort)}
          />
        </div>
      </div>
    </div>
  )
}
