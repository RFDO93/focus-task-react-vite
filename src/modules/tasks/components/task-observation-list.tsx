import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { cn, formatRelativeTime } from '@core/utils'
import { OBSERVATION_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskObservationListProps } from '@modules/tasks/types'
import {
  ComponentButton,
  ComponentIcon,
  ComponentIconButton,
  ComponentMarkdown,
  ComponentMarkdownEditor,
} from '@shared/components'

interface ObservationEditorProps {
  label: string
  initialValue: string
  compact: boolean
  submitLabel: string
  onCancel: () => void
  onSubmit: (text: string) => Promise<boolean>
}

/** Editor en línea de una observación (nueva o existente). */
function ObservationEditor({ label, initialValue, compact, submitLabel, onCancel, onSubmit }: ObservationEditorProps) {
  const [draft, setDraft] = useState(initialValue)
  const [isSaving, setIsSaving] = useState(false)
  const isEmpty = draft.trim() === ''

  const submit = async () => {
    if (isEmpty) return
    if (draft.trim() === initialValue) {
      onCancel()
      return
    }
    setIsSaving(true)
    const saved = await onSubmit(draft)
    setIsSaving(false)
    if (saved) onCancel()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      void submit()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onCancel()
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <ComponentMarkdownEditor
        aria-label={label}
        value={draft}
        rows={compact ? 2 : 3}
        maxLength={OBSERVATION_MAX_LENGTH}
        autoFocus
        placeholder="Escribe una observación… (admite markdown)"
        onValueChange={setDraft}
        onKeyDown={handleKeyDown}
      />
      <div className="flex justify-end gap-2">
        <ComponentButton variant="ghost" size="sm" onClick={onCancel} disabled={isSaving}>
          Cancelar
        </ComponentButton>
        <ComponentButton size="sm" onClick={() => void submit()} loading={isSaving} disabled={isEmpty}>
          {submitLabel}
        </ComponentButton>
      </div>
    </div>
  )
}

/** Listado de observaciones de una tarea o subtarea, con alta, edición y borrado en línea. */
export function TaskObservationList({
  observations,
  now,
  readOnly = false,
  compact = false,
  ownerLabel,
  onAdd,
  onEdit,
  onDelete,
}: TaskObservationListProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const handleDelete = async (observationId: string) => {
    if (!onDelete) return
    setDeletingId(observationId)
    await onDelete(observationId)
    setDeletingId(null)
  }

  return (
    <div className="flex flex-col gap-2">
      {observations.length === 0 && !isAdding && !compact && (
        <p className="flex items-center gap-2 rounded-lg bg-surface-muted p-3 text-body-sm text-muted">
          <ComponentIcon name="forum" size="sm" /> Sin observaciones todavía.
        </p>
      )}

      {observations.length > 0 && (
        <ul className="flex flex-col gap-2">
          {observations.map((observation) => (
            <li
              key={observation.id}
              className={cn(
                'flex flex-col gap-1 rounded-lg border-l-2 border-primary-soft',
                compact ? 'bg-surface-muted/60 px-2.5 py-1.5' : 'bg-canvas px-3 py-2',
              )}
            >
              {editingId === observation.id && onEdit ? (
                <ObservationEditor
                  label={`Editar observación de «${ownerLabel}»`}
                  initialValue={observation.text}
                  compact={compact}
                  submitLabel="Guardar"
                  onCancel={() => setEditingId(null)}
                  onSubmit={(text) => onEdit(observation.id, text)}
                />
              ) : (
                <>
                  <div className="flex items-center justify-between gap-2">
                    <time dateTime={observation.createdAt} className="text-label-sm text-subtle">
                      {formatRelativeTime(observation.createdAt, now)}
                    </time>
                    {!readOnly && (
                      <div className="flex shrink-0 items-center gap-1">
                        {onEdit && (
                          <ComponentIconButton
                            aria-label="Editar observación"
                            title="Editar observación"
                            size="sm"
                            icon={<ComponentIcon name="edit" />}
                            onClick={() => setEditingId(observation.id)}
                          />
                        )}
                        {onDelete && (
                          <ComponentIconButton
                            aria-label="Eliminar observación"
                            title="Eliminar observación"
                            size="sm"
                            icon={<ComponentIcon name="delete" />}
                            disabled={deletingId === observation.id}
                            onClick={() => void handleDelete(observation.id)}
                            className="text-danger hover:bg-priority-high-bg hover:text-danger"
                          />
                        )}
                      </div>
                    )}
                  </div>
                  <ComponentMarkdown className="text-body-sm text-fg">{observation.text}</ComponentMarkdown>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      {!readOnly && onAdd &&
        (isAdding ? (
          <ObservationEditor
            label={`Nueva observación de «${ownerLabel}»`}
            initialValue=""
            compact={compact}
            submitLabel="Añadir"
            onCancel={() => setIsAdding(false)}
            onSubmit={onAdd}
          />
        ) : (
          <ComponentButton
            variant="ghost"
            size="sm"
            className="self-start"
            leftIcon={<ComponentIcon name="add_comment" />}
            onClick={() => setIsAdding(true)}
          >
            Añadir observación
          </ComponentButton>
        ))}
    </div>
  )
}
