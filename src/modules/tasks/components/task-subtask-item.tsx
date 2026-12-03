import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { SUBTASK_NOTE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskSubtaskItemProps } from '@modules/tasks/types'
import {
  ComponentButton,
  ComponentCheckbox,
  ComponentIcon,
  ComponentIconButton,
  ComponentMarkdown,
  ComponentMarkdownEditor,
  ComponentMenu,
} from '@shared/components'
import type { ComponentMenuItem } from '@shared/types'
import { cn } from '@core/utils'
import { TaskObservationList } from './task-observation-list'
import { TaskSubtaskTitleEditor } from './task-subtask-title-editor'

/** Fila de subtarea en el detalle: check, título, nota y observaciones, con edición en línea y borrado. */
export function TaskSubtaskItem({
  subtask,
  now,
  readOnly,
  dragHandle = null,
  onToggle,
  onNoteSave,
  onTitleSave,
  onDelete,
  onObservationAdd,
  onObservationEdit,
  onObservationDelete,
}: TaskSubtaskItemProps) {
  const observations = subtask.observations ?? []
  const [showObservations, setShowObservations] = useState(false)
  const canObserve = !readOnly && Boolean(onObservationAdd)
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(subtask.note)
  const [isSaving, setIsSaving] = useState(false)
  const canEdit = !readOnly && Boolean(onNoteSave)
  // Nota y observaciones: todo el ancho en móvil; desde `sm`, alineadas con el texto (más a la derecha si hay asa).
  const indent = dragHandle ? 'sm:pl-15' : 'sm:pl-7.5'
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const canEditTitle = !readOnly && Boolean(onTitleSave)
  const canDelete = !readOnly && Boolean(onDelete)

  const handleDelete = async () => {
    if (!onDelete) return
    setIsDeleting(true)
    const deleted = await onDelete(subtask.id)
    // Si se eliminó, la fila se desmonta.
    if (!deleted) setIsDeleting(false)
  }

  const startEditing = () => {
    setDraft(subtask.note)
    setIsEditing(true)
  }

  const save = async () => {
    if (!onNoteSave) return
    if (draft.trim() === subtask.note) {
      setIsEditing(false)
      return
    }
    setIsSaving(true)
    const saved = await onNoteSave(subtask.id, draft)
    setIsSaving(false)
    if (saved) setIsEditing(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      void save()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      setIsEditing(false)
    }
  }

  const canShowObservations = canObserve || observations.length > 0
  const canAddNote = canEdit && !isEditing

  // En móvil las acciones van en un menú; desde `sm` se muestran como iconos.
  const menuItems: ComponentMenuItem[] = [
    ...(canShowObservations
      ? [
          {
            id: 'observations',
            icon: 'forum',
            label: `${showObservations ? 'Ocultar' : 'Ver'} observaciones (${observations.length})`,
            onSelect: () => setShowObservations((current) => !current),
          },
        ]
      : []),
    ...(canAddNote
      ? [
          {
            id: 'note',
            icon: subtask.note ? 'edit_note' : 'add_comment',
            label: subtask.note ? 'Editar nota' : 'Añadir nota',
            onSelect: startEditing,
          },
        ]
      : []),
    ...(canEditTitle
      ? [{ id: 'edit', icon: 'edit', label: 'Editar subtarea', onSelect: () => setIsEditingTitle(true) }]
      : []),
    ...(canDelete
      ? [
          {
            id: 'delete',
            icon: 'delete',
            label: 'Eliminar subtarea',
            tone: 'danger' as const,
            disabled: isDeleting,
            onSelect: () => void handleDelete(),
          },
        ]
      : []),
  ]

  return (
    <div className="flex flex-col gap-1">
      {isEditingTitle && onTitleSave ? (
        <TaskSubtaskTitleEditor
          label={`Editar subtarea «${subtask.title}»`}
          initialValue={subtask.title}
          onCancel={() => setIsEditingTitle(false)}
          onSubmit={(title) => onTitleSave(subtask.id, title)}
        />
      ) : (
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            {dragHandle}
            <ComponentCheckbox
              label={subtask.title}
              strikeLabel
              checked={subtask.completed}
              disabled={readOnly}
              onChange={() => onToggle?.(subtask.id)}
              className="min-w-0 items-center! [&>span:last-child]:min-w-0 [&>span:last-child]:wrap-anywhere"
            />
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {subtask.completed && <ComponentIcon name="done" size="sm" className="text-success" />}
            {menuItems.length > 0 && (
              <ComponentMenu
                aria-label={`Acciones de la subtarea «${subtask.title}»`}
                items={menuItems}
                className="sm:hidden"
              />
            )}
            <div className="hidden items-center gap-1 sm:flex">
              {canShowObservations && (
                <ComponentIconButton
                  aria-label={`${showObservations ? 'Ocultar' : 'Ver'} observaciones de «${subtask.title}» (${observations.length})`}
                  aria-expanded={showObservations}
                  title="Observaciones"
                  size="sm"
                  icon={
                    <span className="relative inline-flex">
                      <ComponentIcon name="forum" />
                      {observations.length > 0 && (
                        <span className="absolute -top-1.5 -right-2 min-w-4 rounded-full bg-primary px-1 text-center text-[10px] leading-4 text-on-primary tabular-nums">
                          {observations.length}
                        </span>
                      )}
                    </span>
                  }
                  onClick={() => setShowObservations((current) => !current)}
                  className={showObservations ? 'text-primary' : undefined}
                />
              )}
              {canAddNote && (
                <ComponentIconButton
                  aria-label={subtask.note ? `Editar nota de «${subtask.title}»` : `Añadir nota a «${subtask.title}»`}
                  size="sm"
                  icon={<ComponentIcon name={subtask.note ? 'edit_note' : 'add_comment'} />}
                  onClick={startEditing}
                />
              )}
              {canEditTitle && (
                <ComponentIconButton
                  aria-label={`Editar subtarea «${subtask.title}»`}
                  title="Editar subtarea"
                  size="sm"
                  icon={<ComponentIcon name="edit" />}
                  onClick={() => setIsEditingTitle(true)}
                />
              )}
              {canDelete && (
                <ComponentIconButton
                  aria-label={`Eliminar subtarea «${subtask.title}»`}
                  title="Eliminar subtarea"
                  size="sm"
                  icon={<ComponentIcon name="delete" />}
                  disabled={isDeleting}
                  onClick={() => void handleDelete()}
                  className="text-danger hover:bg-priority-high-bg hover:text-danger"
                />
              )}
            </div>
          </div>
        </div>
      )}

      {isEditing ? (
        <div className={cn('flex flex-col gap-2', indent)}>
          <ComponentMarkdownEditor
            aria-label={`Nota de «${subtask.title}»`}
            value={draft}
            rows={3}
            maxLength={SUBTASK_NOTE_MAX_LENGTH}
            autoFocus
            placeholder="Escribe una nota… (admite markdown)"
            onValueChange={setDraft}
            onKeyDown={handleKeyDown}
          />
          <div className="flex justify-end gap-2">
            <ComponentButton variant="ghost" size="sm" onClick={() => setIsEditing(false)} disabled={isSaving}>
              Cancelar
            </ComponentButton>
            <ComponentButton size="sm" onClick={() => void save()} loading={isSaving}>
              Guardar
            </ComponentButton>
          </div>
        </div>
      ) : (
        subtask.note && (
          <ComponentMarkdown className={cn('text-body-sm text-muted', indent)}>{subtask.note}</ComponentMarkdown>
        )
      )}

      {showObservations && (
        <div className={cn('pt-1', indent)}>
          <TaskObservationList
            compact
            observations={observations}
            now={now}
            readOnly={readOnly}
            ownerLabel={subtask.title}
            onAdd={onObservationAdd && ((text) => onObservationAdd(subtask.id, text))}
            onEdit={onObservationEdit && ((id, text) => onObservationEdit(subtask.id, id, text))}
            onDelete={onObservationDelete && ((id) => onObservationDelete(subtask.id, id))}
          />
        </div>
      )}
    </div>
  )
}
