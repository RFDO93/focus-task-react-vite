import { useTaskForm } from '@modules/tasks/hooks/use-task-form'
import type { TaskEditorProps } from '@modules/tasks/types'
import { TaskDetailCard } from './task-detail-card'
import { TaskForm } from './task-form'
import { TaskLeaveDialog } from './task-leave-dialog'

/** Formulario con vista previa en vivo (xl: detalle 7 col + formulario 5 col, como en Stitch). */
export function TaskEditor({ mode, task }: TaskEditorProps) {
  const form = useTaskForm(mode, task)

  return (
    <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
    
      <div className="mx-auto w-full max-w-2xl xl:col-span-7 xl:max-w-none">
        <TaskForm
          mode={mode}
          values={form.values}
          errors={form.errors}
          todayKey={form.todayKey}
          isSubmitting={form.isSubmitting}
          subtaskDraft={form.subtaskDraft}
          onFieldChange={form.onFieldChange}
          onSubtaskDraftChange={form.onSubtaskDraftChange}
          onAddSubtask={form.onAddSubtask}
          onToggleSubtask={form.onToggleSubtask}
          onRemoveSubtask={form.onRemoveSubtask}
          onRenameSubtask={form.onRenameSubtask}
          onReorderSubtasks={form.onReorderSubtasks}
          onSubtaskNoteChange={form.onSubtaskNoteChange}
          onSubmit={form.onSubmit}
          onKeyDown={form.onKeyDown}
          onCancel={form.onCancel}
        />
      </div>

      <section aria-label="Vista previa" className="hidden xl:sticky xl:top-22 xl:col-span-5 xl:block">
        <TaskDetailCard task={form.previewTask} todayKey={form.todayKey} now={form.now} readOnly />
      </section>

      <TaskLeaveDialog open={form.leaveDialogOpen} onStay={form.stay} onLeave={form.leave} />
    </div>
  )
}
