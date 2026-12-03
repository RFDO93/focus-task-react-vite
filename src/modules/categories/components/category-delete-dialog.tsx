import type { CategoryDeleteDialogProps } from '@modules/categories/types'
import { formatTaskCount } from '@modules/categories/utils'
import { ComponentButton, ComponentDialog } from '@shared/components'

/** Confirmación de borrado con el número de tareas que quedarán sin categoría. */
export function CategoryDeleteDialog({ category, taskCount, isDeleting, onConfirm, onClose }: CategoryDeleteDialogProps) {
  return (
    <ComponentDialog
      open={category !== null}
      onClose={onClose}
      title={category ? `¿Eliminar «${category.name}»?` : 'Eliminar categoría'}
      icon="delete"
      dismissible={!isDeleting}
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onClose} disabled={isDeleting}>
            Cancelar
          </ComponentButton>
          <ComponentButton variant="danger" onClick={onConfirm} loading={isDeleting}>
            Eliminar
          </ComponentButton>
        </>
      }
    >
      {taskCount > 0 && (
        <p className="text-body-md text-muted">
          {taskCount === 1
            ? 'La tarea de esta categoría quedará sin categoría.'
            : `Las ${formatTaskCount(taskCount)} de esta categoría quedarán sin categoría.`}{' '}
          Esta acción no se puede deshacer.
        </p>
      )}
    </ComponentDialog>
  )
}
