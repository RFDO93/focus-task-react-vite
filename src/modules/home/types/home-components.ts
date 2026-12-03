import type { Priority, Task, TaskProgress, WeeklyStatDay } from '@modules/tasks/types'
import type { HomeEnergy } from './home-energy'
import type { HomeTaskFilter, HomeTaskFilterCounts, HomeTaskSort } from './home-task-filter'

export interface HomeGreetingProps {
  greeting: string
  dateLabel: string
  remaining: number
  zenMode: boolean
  onToggleZen: () => void
}

export interface HomeProgressCardProps {
  progress: TaskProgress
  streak: number
  /** Diferencia en puntos porcentuales respecto a ayer, o null si ayer no hubo tareas. */
  deltaVsYesterday: number | null
  quote: string
  energy: HomeEnergy
}

export interface HomeEnergyMeterProps {
  energy: HomeEnergy
}

export interface HomeTaskFiltersProps {
  filter: HomeTaskFilter
  onFilterChange: (filter: HomeTaskFilter) => void
  counts: HomeTaskFilterCounts
  sort: HomeTaskSort
  onSortChange: (sort: HomeTaskSort) => void
}

export interface HomeTaskListProps {
  tasks: Task[]
  todayKey: string
  isLoading: boolean
  error: string | null
  isEmpty: boolean
  filter: HomeTaskFilter
  zenMode: boolean
  onRetry: () => void
  onToggle: (task: Task, completed: boolean) => void
  onSnooze: (task: Task) => void
  onOpen: (task: Task) => void
  onQuickAdd: () => void
}

export interface HomeTaskItemProps {
  task: Task
  todayKey: string
  onToggle: (task: Task, completed: boolean) => void
  onSnooze: (task: Task) => void
  onOpen: (task: Task) => void
}

export interface HomeWeeklySummaryProps {
  days: WeeklyStatDay[]
}

export interface HomeQuickAddValues {
  title: string
  /** Id de categoría, o null = sin categoría. */
  category: string | null
  priority: Priority
  dueTime: string
}

export interface HomeQuickAddDialogProps {
  open: boolean
  onClose: () => void
}
