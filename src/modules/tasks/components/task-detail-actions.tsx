import type { TaskDetailActionsProps } from '@modules/tasks/types'
import { ComponentButton, ComponentIcon, ComponentKbd } from '@shared/components'

export function TaskDetailActions({ archived, onArchive, onRequestDelete }: TaskDetailActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface-muted p-4">
      <p className="flex items-center gap-2 text-body-sm text-fg">
        <ComponentIcon name="lightbulb" className="text-primary" />
        <span>
          Consejo: en el formulario, <ComponentKbd>⌘</ComponentKbd> + <ComponentKbd>Enter</ComponentKbd> guarda los
          cambios.
        </span>
      </p>
      <div className="flex items-center gap-2">
        <ComponentButton
          variant="secondary"
          size="sm"
          leftIcon={<ComponentIcon name={archived ? 'unarchive' : 'inventory_2'} />}
          onClick={onArchive}
        >
          {archived ? 'Restaurar' : 'Archivar'}
        </ComponentButton>
        <ComponentButton variant="danger" size="sm" leftIcon={<ComponentIcon name="delete" />} onClick={onRequestDelete}>
          Eliminar
        </ComponentButton>
      </div>
    </div>
  )
}
