import type { ChangeEvent, Ref } from 'react'
import type { Category, Priority, Task } from './task'
import type { TaskSort, TaskStatusFilter } from './task-filters'
import type { TaskGroupKey } from './task-group'
import type { TaskListFilters } from './task-list-filters'
import type { TaskStatusCounts } from './task-stats'

export interface TasksListHeaderProps {
  activeCount: number
  weekPercent: number
  weekCompleted: number
}

export interface TaskFiltersToolbarProps {
  filters: TaskListFilters
  counts: TaskStatusCounts
  archivedCount: number
  searchValue: string
  searchRef: Ref<HTMLInputElement>
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void
  onSearchClear: () => void
  onStatusChange: (status: TaskStatusFilter) => void
  onCategoryChange: (category: Category | null) => void
  onPriorityChange: (priority: Priority | null) => void
  onSortChange: (sort: TaskSort) => void
  onArchivedChange: (archived: boolean) => void
}

export interface TaskActiveFiltersBarProps {
  filters: TaskListFilters
  onReset: () => void
}

export interface TaskListItemProps {
  task: Task
  todayKey: string
  onToggle: (task: Task, completed: boolean) => void
  onOpen: (task: Task) => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

export interface TaskGroupSectionProps {
  groupKey: TaskGroupKey | 'archived'
  tasks: Task[]
  todayKey: string
  /** Para Completadas: plegada salvo que se filtre por ellas. */
  defaultOpen?: boolean
  onToggle: (task: Task, completed: boolean) => void
  onOpen: (task: Task) => void
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

export interface TasksEmptyStateProps {
  hasFilters: boolean
  onReset: () => void
  onCreate: () => void
}
