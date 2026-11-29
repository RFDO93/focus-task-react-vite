import type { TaskSubtaskChecklistProps } from '@modules/tasks/types'
import { ComponentCheckbox, ComponentIcon, ComponentProgressBar } from '@shared/components'

export function TaskSubtaskChecklist({ subtasks, readOnly = false, onToggle }: TaskSubtaskChecklistProps) {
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
        {subtasks.length > 0 && <span className="text-label-sm whitespace-nowrap text-muted">{percent}% completado</span>}
      </div>

      {subtasks.length === 0 ? (
        <p className="flex items-center gap-2 rounded-lg bg-surface-muted p-3 text-body-sm text-muted">
          <ComponentIcon name="checklist" size="sm" /> Sin subtareas. Puedes añadirlas al editar la tarea.
        </p>
      ) : (
        <>
          <ComponentProgressBar value={percent} aria-label={`Subtareas completadas: ${percent}%`} />
          <ul className="mt-2 flex flex-col gap-2">
            {subtasks.map((subtask) => (
              <li
                key={subtask.id}
                className="flex items-center justify-between gap-2 rounded-lg bg-canvas px-3 py-2 transition-colors hover:bg-surface-muted"
              >
                <ComponentCheckbox
                  label={subtask.title}
                  strikeLabel
                  checked={subtask.completed}
                  disabled={readOnly}
                  onChange={() => onToggle?.(subtask.id)}
                  className="min-w-0 [&>span:last-child]:truncate"
                />
                {subtask.completed && <ComponentIcon name="done" size="sm" className="shrink-0 text-success" />}
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
