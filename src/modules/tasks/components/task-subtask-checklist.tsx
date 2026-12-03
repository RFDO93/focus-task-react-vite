import type { TaskSubtaskChecklistProps } from '@modules/tasks/types'
import { ComponentIcon, ComponentProgressBar } from '@shared/components'
import { TaskSortableItem } from './task-sortable-item'
import { TaskSortableList } from './task-sortable-list'
import { TaskSubtaskItem } from './task-subtask-item'

export function TaskSubtaskChecklist({
  subtasks,
  now,
  readOnly = false,
  onToggle,
  onNoteSave,
  onTitleSave,
  onReorder,
  onDelete,
  onObservationAdd,
  onObservationEdit,
  onObservationDelete,
}: TaskSubtaskChecklistProps) {
  // Con una sola subtarea no hay nada que ordenar.
  const canReorder = !readOnly && Boolean(onReorder) && subtasks.length > 1
  const completed = subtasks.filter((subtask) => subtask.completed).length
  const percent = subtasks.length > 0 ? Math.round((completed / subtasks.length) * 100) : 0

  return (
    <section aria-label="Checklist de subtareas" className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <h3 className="flex flex-wrap items-center gap-2 text-label-lg text-fg">
          Checklist de Subtareas
          {subtasks.length > 0 && (
            <span className="rounded-full bg-primary-soft px-2 py-0.5 text-label-sm whitespace-nowrap text-primary tabular-nums">
              {completed} de {subtasks.length} listas
            </span>
          )}
        </h3>
        {subtasks.length > 0 && (
          <span className="text-label-sm whitespace-nowrap text-muted">{percent}% completado</span>
        )}
      </div>

      {subtasks.length === 0 ? (
        <p className="flex items-center gap-2 rounded-lg bg-surface-muted p-3 text-body-sm text-muted">
          <ComponentIcon name="checklist" size="sm" /> Sin subtareas. Puedes añadirlas al editar la tarea.
        </p>
      ) : (
        <>
          <ComponentProgressBar value={percent} aria-label={`Subtareas completadas: ${percent}%`} />
          <TaskSortableList
            ids={subtasks.map((subtask) => subtask.id)}
            disabled={!canReorder}
            onReorder={(activeId, overId) => onReorder?.(activeId, overId)}
          >
            <ul className="mt-2 flex flex-col gap-2">
              {subtasks.map((subtask) => (
                <TaskSortableItem
                  key={subtask.id}
                  id={subtask.id}
                  label={subtask.title}
                  disabled={!canReorder}
                  className="rounded-lg bg-canvas px-3 py-2 transition-colors hover:bg-surface-muted"
                >
                  {(handle) => (
                    <TaskSubtaskItem
                      subtask={subtask}
                      dragHandle={handle}
                      now={now}
                      readOnly={readOnly}
                      onToggle={onToggle}
                      onNoteSave={onNoteSave}
                      onTitleSave={onTitleSave}
                      onDelete={onDelete}
                      onObservationAdd={onObservationAdd}
                      onObservationEdit={onObservationEdit}
                      onObservationDelete={onObservationDelete}
                    />
                  )}
                </TaskSortableItem>
              ))}
            </ul>
          </TaskSortableList>
        </>
      )}
    </section>
  )
}
