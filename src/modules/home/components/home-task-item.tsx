import { cn } from '@core/utils'
import type { HomeTaskItemProps } from '@modules/home/types'
import { formatHomeTaskMeta } from '@modules/home/utils'
import { TaskCard } from '@modules/tasks/components'
import { ComponentIcon, ComponentIconButton } from '@shared/components'

export function HomeTaskItem({ task, todayKey, onToggle, onSnooze, onOpen }: HomeTaskItemProps) {
  const meta = formatHomeTaskMeta(task, todayKey)

  return (
    <TaskCard
      title={task.title}
      description={task.description || undefined}
      categories={task.categories}
      priority={task.completed ? undefined : task.priority}
      completed={task.completed}
      clampDescription
      onCompletedChange={(completed) => onToggle(task, completed)}
      className={cn(task.completed && 'bg-surface-muted/60')}
      meta={
        <span className={cn('inline-flex items-center gap-1', meta.overdue && 'text-danger')}>
          <ComponentIcon name={meta.icon} /> {meta.text}
        </span>
      }
      actions={
        <div className="flex">
          {!task.completed && (
            <ComponentIconButton
              aria-label={`Posponer «${task.title}» a mañana`}
              title="Posponer a mañana"
              size="sm"
              icon={<ComponentIcon name="snooze" />}
              onClick={() => onSnooze(task)}
            />
          )}
          <ComponentIconButton
            aria-label={`Ver detalle de «${task.title}»`}
            title="Ver detalle"
            size="sm"
            icon={<ComponentIcon name="more_horiz" />}
            onClick={() => onOpen(task)}
          />
        </div>
      }
    />
  )
}
