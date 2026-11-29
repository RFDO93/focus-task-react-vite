import {
  LIST_HOME_TASK_FILTER,
  LIST_HOME_TASK_SORT,
  MAP_HOME_TASK_FILTER_LABEL,
  MAP_HOME_TASK_SORT_LABEL,
} from '@modules/home/constants'
import type { HomeTaskFilter, HomeTaskFiltersProps, HomeTaskSort } from '@modules/home/types'
import { ComponentCompactSelect, ComponentSegmentedControl } from '@shared/components'

const SORT_OPTIONS = LIST_HOME_TASK_SORT.map((value) => ({ value, label: MAP_HOME_TASK_SORT_LABEL[value] }))

export function HomeTaskFilters({ filter, onFilterChange, counts, sort, onSortChange }: HomeTaskFiltersProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <ComponentSegmentedControl<HomeTaskFilter>
        aria-label="Filtrar tareas de hoy"
        value={filter}
        onValueChange={onFilterChange}
        options={LIST_HOME_TASK_FILTER.map((value) => ({
          value,
          label: MAP_HOME_TASK_FILTER_LABEL[value],
          count: counts[value],
          selectedClassName: 'bg-primary text-on-primary shadow-tier1',
        }))}
        className="max-sm:flex max-sm:w-full max-sm:[&>label]:flex-1 max-sm:[&>label]:px-2"
      />
      <div className="flex items-center gap-2 text-label-sm text-subtle">
        <span aria-hidden className="hidden sm:inline">
          Ordenar:
        </span>
        <ComponentCompactSelect
          aria-label="Ordenar tareas"
          options={SORT_OPTIONS}
          value={sort}
          onChange={(event) => onSortChange(event.target.value as HomeTaskSort)}
        />
      </div>
    </div>
  )
}
