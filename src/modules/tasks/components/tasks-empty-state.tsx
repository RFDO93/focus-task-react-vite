import type { TasksEmptyStateProps } from '@modules/tasks/types'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentIcon } from '@shared/components'

export function TasksEmptyState({ hasFilters, onReset, onCreate }: TasksEmptyStateProps) {
  return (
    <ComponentCard>
      <ComponentEmptyState
        icon="task_alt"
        title="¡Todo al día!"
        description={
          hasFilters
            ? 'No se han encontrado tareas con los filtros actuales.'
            : 'Has dejado esta bandeja completamente vacía. Crea una tarea cuando la necesites.'
        }
        action={
          <div className="flex flex-wrap items-center justify-center gap-2">
            {hasFilters && (
              <ComponentButton variant="secondary" onClick={onReset}>
                Limpiar filtros
              </ComponentButton>
            )}
            <ComponentButton leftIcon={<ComponentIcon name="add" />} onClick={onCreate}>
              Crear nueva tarea
            </ComponentButton>
          </div>
        }
      />
    </ComponentCard>
  )
}
