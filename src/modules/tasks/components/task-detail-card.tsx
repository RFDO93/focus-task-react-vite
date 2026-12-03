import { useId } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@core/hooks/use-auth'
import { cn, formatRelativeTime, getUserDisplayName } from '@core/utils'
import { CategoryBadge } from '@modules/categories/components'
import type { TaskDetailCardProps } from '@modules/tasks/types'
import { getShortTaskId } from '@modules/tasks/utils'
import { ComponentBadge, ComponentCard, ComponentCheckbox, ComponentIcon, ComponentIconButton } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'
import { PriorityIndicator } from './priority-indicator'
import { TaskMetricsStrip } from './task-metrics-strip'
import { TaskObservationList } from './task-observation-list'
import { TaskSubtaskChecklist } from './task-subtask-checklist'

export function TaskDetailCard({
  task,
  todayKey,
  now,
  readOnly = false,
  onToggle,
  onToggleSubtask,
  onSubtaskNoteSave,
  onSubtaskTitleSave,
  onSubtaskReorder,
  onSubtaskDelete,
  onObservationAdd,
  onObservationEdit,
  onObservationDelete,
  onDuplicate,
  onRequestDelete,
  editHref,
}: TaskDetailCardProps) {
  const titleId = useId()
  const { user } = useAuth()

  return (
    <ComponentCard className="relative overflow-hidden md:p-8">
      <div aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-full bg-primary-soft blur-3xl" />

      <div className="relative flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {task.categories.length > 0 ? (
              task.categories.map((categoryId) => <CategoryBadge key={categoryId} categoryId={categoryId} />)
            ) : (
              <CategoryBadge categoryId={null} />
            )}
            <PriorityIndicator priority={task.priority} appearance="badge" />
            {task.archived && <ComponentBadge>Archivada</ComponentBadge>}
            {readOnly && <ComponentBadge tone="primary">Vista previa</ComponentBadge>}
          </div>
          {!readOnly && (
            <div className="flex items-center gap-1">
              <ComponentIconButton
                aria-label="Duplicar tarea"
                title="Duplicar tarea"
                size="sm"
                icon={<ComponentIcon name="content_copy" />}
                onClick={onDuplicate}
              />
              <ComponentIconButton
                aria-label="Eliminar tarea"
                title="Eliminar tarea"
                size="sm"
                icon={<ComponentIcon name="delete" />}
                onClick={onRequestDelete}
                className="text-danger hover:bg-priority-high-bg hover:text-danger"
              />
              {editHref && (
                <Link
                  to={editHref}
                  replace
                  className={cn(
                    'flex items-center gap-1 rounded-lg bg-primary-soft px-3 py-1.5 text-label-md text-primary transition-colors hover:bg-primary hover:text-on-primary',
                    FOCUS_RING,
                  )}
                >
                  <ComponentIcon name="edit" size="sm" /> Editar
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="flex items-start gap-4">
          <div className="pt-1">
            <ComponentCheckbox
              checked={task.completed}
              disabled={readOnly}
              onChange={(event) => onToggle?.(event.target.checked)}
              aria-labelledby={titleId}
            />
          </div>
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className={cn(
                'text-headline-md break-words transition-colors',
                task.completed ? 'text-subtle line-through' : 'text-fg',
              )}
            >
              {task.title}
            </h2>
            {task.description && (
              <p className="mt-1 text-body-md whitespace-pre-line text-muted">{task.description}</p>
            )}
          </div>
        </div>

        <TaskMetricsStrip task={task} now={now} todayKey={todayKey} />
        <TaskSubtaskChecklist
          subtasks={task.subtasks}
          now={now}
          readOnly={readOnly}
          onToggle={onToggleSubtask}
          onNoteSave={onSubtaskNoteSave}
          onTitleSave={onSubtaskTitleSave}
          onReorder={onSubtaskReorder}
          onDelete={onSubtaskDelete}
          onObservationAdd={onObservationAdd}
          onObservationEdit={onObservationEdit}
          onObservationDelete={onObservationDelete}
        />

        <section aria-label="Observaciones de la tarea" className="flex flex-col gap-2">
          <h3 className="flex flex-wrap items-center gap-2 text-label-lg text-fg">
            Observaciones
            {(task.observations ?? []).length > 0 && (
              <span className="rounded-full bg-primary-soft px-2 py-0.5 text-label-sm whitespace-nowrap text-primary tabular-nums">
                {(task.observations ?? []).length}
              </span>
            )}
          </h3>
          <TaskObservationList
            observations={task.observations ?? []}
            now={now}
            readOnly={readOnly}
            ownerLabel={task.title}
            onAdd={onObservationAdd && ((text) => onObservationAdd(null, text))}
            onEdit={onObservationEdit && ((id, text) => onObservationEdit(null, id, text))}
            onDelete={onObservationDelete && ((id) => onObservationDelete(null, id))}
          />
        </section>

        <footer className="flex flex-col items-start justify-between gap-2 text-muted sm:flex-row sm:items-center">
          <span className="flex items-center gap-1 text-body-sm">
            <ComponentIcon name="history" size="sm" className="text-subtle" />
            {readOnly && task.id === 'nueva'
              ? 'Se creará al guardar'
              : `Creada ${formatRelativeTime(task.createdAt, now)} por ${getUserDisplayName(user)}`}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-1 text-label-sm text-fg">
            <ComponentIcon name="sync" size="sm" className="text-success" />
            ID: {task.id === 'nueva' ? '#TSK-NUEVA' : getShortTaskId(task.id)} • Sincronizada
          </span>
        </footer>
      </div>
    </ComponentCard>
  )
}
