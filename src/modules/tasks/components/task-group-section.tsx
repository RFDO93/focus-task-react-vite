import { useId } from 'react'
import { cn } from '@core/utils'
import { MAP_TASK_GROUP_ICON, MAP_TASK_GROUP_LABEL } from '@modules/tasks/constants'
import type { TaskGroupSectionProps } from '@modules/tasks/types'
import { formatTaskGroupCaption } from '@modules/tasks/utils'
import { ComponentIcon } from '@shared/components'
import { TaskListItem } from './task-list-item'

export function TaskGroupSection({
  groupKey,
  tasks,
  todayKey,
  defaultOpen,
  onToggle,
  onOpen,
  onEdit,
  onDelete,
}: TaskGroupSectionProps) {
  const headingId = useId()
  const isOverdue = groupKey === 'overdue'
  const label = groupKey === 'archived' ? 'Archivadas' : MAP_TASK_GROUP_LABEL[groupKey]
  const countLabel = isOverdue
    ? `${tasks.length} ${tasks.length === 1 ? 'tarea requerida' : 'tareas requeridas'}`
    : `${tasks.length} ${tasks.length === 1 ? 'tarea' : 'tareas'}`

  const heading = (
    <div className="flex items-center justify-between gap-2 pb-1">
      <div className="flex items-center gap-2">
        {isOverdue ? (
          <span aria-hidden className="size-2.5 animate-pulse rounded-full bg-danger" />
        ) : (
          <ComponentIcon
            name={MAP_TASK_GROUP_ICON[groupKey]}
            className={groupKey === 'today' ? 'text-primary' : groupKey === 'this-week' ? 'text-success' : 'text-subtle'}
          />
        )}
        <h2 id={headingId} className={cn('text-headline-sm', isOverdue ? 'text-danger' : 'text-fg')}>
          {label}
        </h2>
        <span
          className={cn(
            'rounded-full px-2 py-0.5 text-label-sm tabular-nums',
            isOverdue ? 'bg-priority-high-bg text-priority-high-text' : groupKey === 'today' ? 'bg-primary-soft text-primary' : 'bg-surface-muted text-muted',
          )}
        >
          {countLabel}
        </span>
      </div>
      <span className="hidden text-label-sm text-subtle sm:inline">{formatTaskGroupCaption(groupKey, todayKey)}</span>
    </div>
  )

  const list = (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskListItem task={task} todayKey={todayKey} onToggle={onToggle} onOpen={onOpen} onEdit={onEdit} onDelete={onDelete} />
        </li>
      ))}
    </ul>
  )

  if (defaultOpen !== undefined) {
    return (
      <details open={defaultOpen} className="group/details flex flex-col gap-2" aria-labelledby={headingId}>
        <summary className="cursor-pointer list-none rounded-lg [&::-webkit-details-marker]:hidden">
          <div className="flex items-center gap-1">
            <ComponentIcon name="chevron_right" size="sm" className="text-subtle transition-transform group-open/details:rotate-90" />
            <div className="flex-1">{heading}</div>
          </div>
        </summary>
        <div className="mt-2">{list}</div>
      </details>
    )
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-2">
      {heading}
      {list}
    </section>
  )
}
