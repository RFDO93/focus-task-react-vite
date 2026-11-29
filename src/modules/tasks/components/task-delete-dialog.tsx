import type { TaskDeleteDialogProps } from '@modules/tasks/types'
import { ComponentButton, ComponentDialog } from '@shared/components'

export function TaskDeleteDialog({ open, taskTitle, isDeleting, onCancel, onConfirm }: TaskDeleteDialogProps) {
  return (
    <ComponentDialog
      open={open}
      onClose={onCancel}
      icon="delete"
      title="¿Eliminar esta tarea?"
      description="Esta acción no se puede deshacer."
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onCancel} disabled={isDeleting}>
            Cancelar
          </ComponentButton>
          <ComponentButton variant="danger" onClick={onConfirm} loading={isDeleting}>
            Eliminar
          </ComponentButton>
        </>
      }
    >
      <p className="text-body-md text-muted">
        Se eliminará «<span className="text-fg">{taskTitle}</span>» con todas sus subtareas.
      </p>
    </ComponentDialog>
  )
}
