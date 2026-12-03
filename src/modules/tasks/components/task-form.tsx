import { useState } from 'react'
import { CategoryFormDialog } from '@modules/categories/components'
import { useToast } from '@shared/hooks'
import { TASK_CATEGORY_LIMIT, TASK_TITLE_MAX_LENGTH } from '@modules/tasks/constants'
import type { TaskFormProps } from '@modules/tasks/types'
import { ComponentButton, ComponentCard, ComponentIcon, ComponentInput, ComponentTextarea } from '@shared/components'
import { PrioritySelector } from './priority-selector'
import { TaskCategoryPicker } from './task-category-picker'
import { TaskDateField } from './task-date-field'
import { TaskFormOptions } from './task-form-options'
import { TaskFormSubtasks } from './task-form-subtasks'

export function TaskForm({
  mode,
  values,
  errors,
  todayKey,
  isSubmitting,
  subtaskDraft,
  onFieldChange,
  onSubtaskDraftChange,
  onAddSubtask,
  onToggleSubtask,
  onRemoveSubtask,
  onRenameSubtask,
  onReorderSubtasks,
  onSubtaskNoteChange,
  onSubmit,
  onKeyDown,
  onCancel,
}: TaskFormProps) {
  const toast = useToast()
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false)
  /** Se incrementa en cada apertura para reiniciar el formulario del diálogo. */
  const [categoryDialogSession, setCategoryDialogSession] = useState(0)

  const openCategoryDialog = () => {
    setCategoryDialogSession((session) => session + 1)
    setCategoryDialogOpen(true)
  }

  return (
    <ComponentCard padding="none" className="overflow-clip shadow-tier2">
      <div className="flex items-center gap-3 bg-surface-muted p-4 md:p-6">
        <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-on-primary shadow-tier1">
          <ComponentIcon name={mode === 'create' ? 'add_task' : 'edit_calendar'} size="lg" />
        </span>
        <div className="flex flex-col">
          <h2 className="text-headline-sm text-fg">{mode === 'create' ? 'Nueva Tarea' : 'Editar Tarea'}</h2>
          <span className="text-label-sm text-muted">Guardado local en tu dispositivo</span>
        </div>
      </div>

      <form onSubmit={onSubmit} onKeyDown={onKeyDown} noValidate className="flex flex-col gap-6 p-4 md:p-6">
        <ComponentInput
          label={
            <span className="flex w-full items-center justify-between">
              <span>Título de la tarea</span>
              <span className="text-label-sm font-normal text-muted tabular-nums">
                {values.title.length}/{TASK_TITLE_MAX_LENGTH}
              </span>
            </span>
          }
          placeholder="¿Qué necesitas hacer?"
          value={values.title}
          maxLength={TASK_TITLE_MAX_LENGTH}
          onChange={(event) => onFieldChange('title', event.target.value)}
          error={errors.title}
          required
          autoFocus={mode === 'create'}
        />

        <ComponentTextarea
          label="Descripción / Notas"
          placeholder="Añade detalles, notas sobre dependencias o enlaces…"
          rows={3}
          value={values.description}
          onChange={(event) => onFieldChange('description', event.target.value)}
        />

        <TaskDateField
          dueDate={values.dueDate}
          dueTime={values.dueTime}
          todayKey={todayKey}
          error={errors.dueDate}
          onDateChange={(dateKey) => onFieldChange('dueDate', dateKey)}
          onTimeChange={(time) => onFieldChange('dueTime', time)}
        />

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 flex items-center gap-1.5 text-label-lg text-fg">
            <ComponentIcon name="priority_high" size="sm" className="text-muted" /> Nivel de Prioridad
          </legend>
          <PrioritySelector value={values.priority} onValueChange={(priority) => onFieldChange('priority', priority)} />
        </fieldset>

        <TaskCategoryPicker
          value={values.categories}
          onValueChange={(categories) => onFieldChange('categories', categories)}
          onCreate={openCategoryDialog}
        />

        <TaskFormSubtasks
          subtasks={values.subtasks}
          draft={subtaskDraft}
          onDraftChange={onSubtaskDraftChange}
          onAdd={onAddSubtask}
          onToggle={onToggleSubtask}
          onRemove={onRemoveSubtask}
          onRename={onRenameSubtask}
          onReorder={onReorderSubtasks}
          onNoteChange={onSubtaskNoteChange}
        />

        <TaskFormOptions
          reminderEnabled={values.reminderEnabled}
          reminder={values.reminder}
          repeat={values.repeat}
          onReminderEnabledChange={(enabled) => onFieldChange('reminderEnabled', enabled)}
          onReminderChange={(minutes) => onFieldChange('reminder', minutes)}
          onRepeatChange={(repeat) => onFieldChange('repeat', repeat)}
        />

        {/* En móvil los botones quedan fijos en la parte inferior. */}
        <div className="sticky bottom-0 -mx-4 -mb-4 flex items-center justify-end gap-2 bg-glass p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] md:pb-0 backdrop-blur-xl md:static md:mx-0 md:mb-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <ComponentButton variant="ghost" onClick={onCancel} className="flex-1 md:flex-none">
            Descartar
          </ComponentButton>
          <ComponentButton
            type="submit"
            loading={isSubmitting}
            leftIcon={<ComponentIcon name="check_circle" />}
            aria-keyshortcuts="Meta+Enter Control+Enter"
            className="flex-[2] md:flex-none"
          >
            Guardar Tarea
          </ComponentButton>
        </div>
      </form>

      {/* Fuera del <form> de la tarea: el diálogo tiene su propio formulario y no debe enviar la tarea. */}
      <CategoryFormDialog
        key={categoryDialogSession}
        open={categoryDialogOpen}
        category={null}
        onClose={() => setCategoryDialogOpen(false)}
        onSaved={(category) => {
          // La nueva se añade a la selección si queda hueco.
          if (values.categories.length < TASK_CATEGORY_LIMIT) {
            onFieldChange('categories', [...values.categories, category.id])
          } else {
            toast({
              message: `La tarea ya tiene ${TASK_CATEGORY_LIMIT} categorías: quita una para añadir «${category.name}».`,
              icon: 'info',
            })
          }
        }}
      />
    </ComponentCard>
  )
}
