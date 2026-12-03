import { cn } from '@core/utils'
import type { TaskListItemProps } from '@modules/tasks/types'
import { formatTaskDue, getTaskStatus } from '@modules/tasks/utils'
import { ComponentIcon, ComponentIconButton } from '@shared/components'
import { TaskCard } from './task-card'

export function TaskListItem({ task, todayKey, onToggle, onOpen, onEdit, onDelete }: TaskListItemProps) {
  const status = getTaskStatus(task, todayKey)

  return (
    <TaskCard
      title={task.title}
      description={task.description || undefined}
      categories={task.categories}
      priority={task.completed ? undefined : task.priority}
      completed={task.completed}
      clampDescription
      onCompletedChange={(completed) => onToggle(task, completed)}
      className={cn('group', task.completed && 'bg-surface-muted/60')}
      meta={
        <span
          className={cn(
            'inline-flex items-center gap-1',
            status === 'overdue' && 'text-danger',
            status === 'today' && 'text-primary',
          )}
        >
          <ComponentIcon name={status === 'overdue' ? 'event_busy' : task.dueDate ? 'schedule' : 'all_inclusive'} />
          {formatTaskDue(task, todayKey)}
          {task.subtasks.length > 0 && (
            <span className="ml-2 inline-flex items-center gap-1 text-muted">
              <ComponentIcon name="checklist" />
              {task.subtasks.filter((subtask) => subtask.completed).length}/{task.subtasks.length}
            </span>
          )}
        </span>
      }
      actions={
        <div className="flex transition-opacity sm:opacity-0 sm:group-focus-within:opacity-100 sm:group-hover:opacity-100">
          <ComponentIconButton
            aria-label={`Editar «${task.title}»`}
            title="Editar tarea"
            size="sm"
            icon={<ComponentIcon name="edit" />}
            onClick={() => onEdit(task)}
          />
          <ComponentIconButton
            aria-label={`Ver detalle de «${task.title}»`}
            title="Ver detalles"
            size="sm"
            icon={<ComponentIcon name="open_in_new" />}
            onClick={() => onOpen(task)}
          />
          <ComponentIconButton
            aria-label={`Eliminar «${task.title}»`}
            title="Eliminar"
            size="sm"
            icon={<ComponentIcon name="delete" />}
            onClick={() => onDelete(task)}
            className="hover:bg-priority-high-bg hover:text-danger"
          />
        </div>
      }
    />
  )
}
