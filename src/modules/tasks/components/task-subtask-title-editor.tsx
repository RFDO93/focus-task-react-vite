import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { cn } from '@core/utils'
import { SUBTASK_TITLE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskSubtaskTitleEditorProps } from '@modules/tasks/types'
import { ComponentButton } from '@shared/components'
import { FIELD_BASE } from '@shared/constants'
import { TaskSubtaskTitleCounter } from './task-subtask-title-counter'

/** Edición en línea del título de una subtarea: Enter guarda, Escape cancela. */
export function TaskSubtaskTitleEditor({ label, initialValue, onCancel, onSubmit }: TaskSubtaskTitleEditorProps) {
  const [draft, setDraft] = useState(initialValue)
  const [isSaving, setIsSaving] = useState(false)
  const isEmpty = draft.trim() === ''

  const submit = async () => {
    if (isEmpty || isSaving) return
    if (draft.trim() === initialValue) {
      onCancel()
      return
    }
    setIsSaving(true)
    const saved = await onSubmit(draft.trim())
    setIsSaving(false)
    if (saved) onCancel()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      // Evita que el Enter envíe el formulario de la tarea.
      event.preventDefault()
      event.stopPropagation()
      void submit()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onCancel()
    }
  }

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2">
      <div className="relative">
        <input
          aria-label={label}
          value={draft}
          maxLength={SUBTASK_TITLE_MAX_LENGTH}
          autoFocus
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          className={cn(FIELD_BASE, 'h-10 pr-16 pl-3 text-body-sm')}
        />
        <TaskSubtaskTitleCounter length={draft.length} className="absolute top-1/2 right-3 -translate-y-1/2" />
      </div>
      <div className="flex justify-end gap-2">
        <ComponentButton variant="ghost" size="sm" onClick={onCancel} disabled={isSaving}>
          Cancelar
        </ComponentButton>
        <ComponentButton size="sm" onClick={() => void submit()} loading={isSaving} disabled={isEmpty}>
          Guardar
        </ComponentButton>
      </div>
    </div>
  )
}
