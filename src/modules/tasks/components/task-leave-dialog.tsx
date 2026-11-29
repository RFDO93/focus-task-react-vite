import type { TaskLeaveDialogProps } from '@modules/tasks/types'
import { ComponentButton, ComponentDialog } from '@shared/components'

export function TaskLeaveDialog({ open, onStay, onLeave }: TaskLeaveDialogProps) {
  return (
    <ComponentDialog
      open={open}
      onClose={onStay}
      icon="edit_off"
      title="¿Descartar los cambios?"
      description="Tienes cambios sin guardar en esta tarea."
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onStay}>
            Seguir editando
          </ComponentButton>
          <ComponentButton variant="danger" onClick={onLeave}>
            Descartar
          </ComponentButton>
        </>
      }
    />
  )
}
