import { useState } from 'react'
import { SUBTASK_NOTE_MAX_LENGTH, SUBTASK_TITLE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskFormSubtask, TaskFormSubtasksProps } from '@modules/tasks/types'
import {
  ComponentButton,
  ComponentCheckbox,
  ComponentIcon,
  ComponentIconButton,
  ComponentMarkdownEditor,
  ComponentMenu,
} from '@shared/components'
import { FIELD_BASE } from '@shared/constants'
import { cn } from '@core/utils'
import { TaskSortableItem } from './task-sortable-item'
import { TaskSortableList } from './task-sortable-list'
import { TaskSubtaskTitleCounter } from './task-subtask-title-counter'
import { TaskSubtaskTitleEditor } from './task-subtask-title-editor'

export function TaskFormSubtasks({
  subtasks,
  draft,
  onDraftChange,
  onAdd,
  onToggle,
  onRemove,
  onRename,
  onReorder,
  onNoteChange,
}: TaskFormSubtasksProps) {
  const completed = subtasks.filter((subtask) => subtask.completed).length
  // Notas abiertas/cerradas a mano; por defecto, abiertas solo las que ya tienen texto.
  const [noteToggles, setNoteToggles] = useState<Record<string, boolean>>({})
  const [editingId, setEditingId] = useState<string | null>(null)

  const isNoteOpen = (subtask: TaskFormSubtask) => noteToggles[subtask.id] ?? subtask.note !== ''
  const toggleNote = (id: string) => {
    const subtask = subtasks.find((item) => item.id === id)
    if (subtask) setNoteToggles((current) => ({ ...current, [id]: !isNoteOpen(subtask) }))
  }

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
        <TaskSortableList ids={subtasks.map((subtask) => subtask.id)} onReorder={onReorder}>
          <ul className="flex flex-col gap-1.5">
            {subtasks.map((subtask) => (
              <TaskSortableItem
                key={subtask.id}
                id={subtask.id}
                label={subtask.title}
                disabled={editingId === subtask.id}
                className="flex flex-col gap-1.5 rounded-lg bg-canvas px-3 py-1.5"
              >
                {(handle) => (
                  <>
                    {editingId === subtask.id ? (
                      <TaskSubtaskTitleEditor
                        label={`Editar subtarea «${subtask.title}»`}
                        initialValue={subtask.title}
                        onCancel={() => setEditingId(null)}
                        onSubmit={(title) => {
                          onRename(subtask.id, title)
                          return true
                        }}
                      />
                    ) : (
                      <div className="flex items-center gap-2">
                        {handle}
                        <ComponentCheckbox
                          label={subtask.title}
                          strikeLabel
                          checked={subtask.completed}
                          onChange={() => onToggle(subtask.id)}
                          className="min-w-0 flex-1 items-center! [&>span:last-child]:min-w-0 [&>span:last-child]:wrap-anywhere"
                        />
                        {/* En móvil las acciones van en un menú; desde `sm` se muestran como iconos. */}
                        <ComponentMenu
                          aria-label={`Acciones de la subtarea «${subtask.title}»`}
                          className={cn('sm:hidden', subtask.note && 'text-primary')}
                          items={[
                            {
                              id: 'edit',
                              icon: 'edit',
                              label: 'Editar subtarea',
                              onSelect: () => setEditingId(subtask.id),
                            },
                            {
                              id: 'note',
                              icon: subtask.note ? 'edit_note' : 'add_comment',
                              label: isNoteOpen(subtask) ? 'Ocultar nota' : subtask.note ? 'Ver nota' : 'Añadir nota',
                              onSelect: () => toggleNote(subtask.id),
                            },
                            {
                              id: 'delete',
                              icon: 'delete',
                              label: 'Eliminar subtarea',
                              tone: 'danger',
                              onSelect: () => onRemove(subtask.id),
                            },
                          ]}
                        />
                        <div className="hidden items-center gap-1 sm:flex">
                          <ComponentIconButton
                            aria-label={`Editar subtarea «${subtask.title}»`}
                            title="Editar subtarea"
                            size="sm"
                            icon={<ComponentIcon name="edit" />}
                            onClick={() => setEditingId(subtask.id)}
                          />
                          <ComponentIconButton
                            aria-label={
                              isNoteOpen(subtask)
                                ? `Ocultar nota de «${subtask.title}»`
                                : `Añadir nota a «${subtask.title}»`
                            }
                            aria-expanded={isNoteOpen(subtask)}
                            title={isNoteOpen(subtask) ? 'Ocultar nota' : 'Nota'}
                            size="sm"
                            icon={<ComponentIcon name={subtask.note ? 'edit_note' : 'add_comment'} />}
                            onClick={() => toggleNote(subtask.id)}
                            className={cn(subtask.note && 'text-primary')}
                          />
                          <ComponentIconButton
                            aria-label={`Eliminar subtarea «${subtask.title}»`}
                            title="Eliminar subtarea"
                            size="sm"
                            icon={<ComponentIcon name="delete" />}
                            onClick={() => onRemove(subtask.id)}
                            className="text-danger hover:bg-priority-high-bg hover:text-danger"
                          />
                        </div>
                      </div>
                    )}
                    {isNoteOpen(subtask) && (
                      <div className="sm:pl-15">
                        <ComponentMarkdownEditor
                          aria-label={`Nota de «${subtask.title}»`}
                          value={subtask.note}
                          rows={3}
                          maxLength={SUBTASK_NOTE_MAX_LENGTH}
                          placeholder="Escribe una nota… (admite markdown)"
                          onValueChange={(note) => onNoteChange(subtask.id, note)}
                        />
                      </div>
                    )}
                  </>
                )}
              </TaskSortableItem>
            ))}
          </ul>
        </TaskSortableList>
      )}

      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <ComponentIcon
            name="add_circle"
            size="sm"
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-primary"
          />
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
            maxLength={SUBTASK_TITLE_MAX_LENGTH}
            className={cn(FIELD_BASE, 'h-11 pr-16 pl-9 text-body-sm')}
          />
          <TaskSubtaskTitleCounter length={draft.length} className="absolute top-1/2 right-3 -translate-y-1/2" />
        </div>
        <ComponentButton variant="secondary" size="sm" onClick={onAdd} disabled={!draft.trim()} className="h-11">
          Agregar
        </ComponentButton>
      </div>
    </fieldset>
  )
}
