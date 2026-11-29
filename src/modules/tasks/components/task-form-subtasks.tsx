import type { TaskFormSubtasksProps } from '@modules/tasks/types'
import { ComponentButton, ComponentCheckbox, ComponentIcon, ComponentIconButton } from '@shared/components'
import { FIELD_BASE } from '@shared/constants'
import { cn } from '@core/utils'

export function TaskFormSubtasks({ subtasks, draft, onDraftChange, onAdd, onToggle, onRemove }: TaskFormSubtasksProps) {
  const completed = subtasks.filter((subtask) => subtask.completed).length

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 flex w-full items-center justify-between text-label-lg text-fg">
        <span className="flex items-center gap-1.5">
          <ComponentIcon name="checklist" size="sm" className="text-primary" /> Checklist de Subtareas
        </span>
      </legend>
      {subtasks.length > 0 && (
        <p className="-mt-1 text-label-sm text-muted tabular-nums">
          {completed} de {subtasks.length} listas
        </p>
      )}

      {subtasks.length > 0 && (
        <ul className="flex flex-col gap-1.5">
          {subtasks.map((subtask) => (
            <li key={subtask.id} className="flex items-center gap-2 rounded-lg bg-canvas px-3 py-1.5">
              <ComponentCheckbox
                label={subtask.title}
                strikeLabel
                checked={subtask.completed}
                onChange={() => onToggle(subtask.id)}
                className="min-w-0 flex-1 [&>span:last-child]:truncate"
              />
              <ComponentIconButton
                aria-label={`Quitar subtarea «${subtask.title}»`}
                size="sm"
                icon={<ComponentIcon name="close" />}
                onClick={() => onRemove(subtask.id)}
              />
            </li>
          ))}
        </ul>
      )}

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <ComponentIcon name="add_circle" size="sm" className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-primary" />
          <input
            aria-label="Nueva subtarea"
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.metaKey && !event.ctrlKey) {
                event.preventDefault()
                onAdd()
              }
            }}
            placeholder="Añadir nueva subtarea…"
            className={cn(FIELD_BASE, 'h-11 pr-3 pl-9 text-body-sm')}
          />
        </div>
        <ComponentButton variant="secondary" size="sm" onClick={onAdd} disabled={!draft.trim()} className="h-11">
          Agregar
        </ComponentButton>
      </div>
    </fieldset>
  )
}
