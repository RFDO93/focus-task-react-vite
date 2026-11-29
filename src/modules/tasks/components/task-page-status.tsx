import { useNavigate } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import type { TaskPageStatusProps } from '@modules/tasks/types'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentIcon, ComponentSpinner } from '@shared/components'

/** Estados de carga, error y "no encontrada" de las páginas de una tarea. */
export function TaskPageStatus({ isLoading, isNotFound, error, onRetry }: TaskPageStatusProps) {
  const navigate = useNavigate()

  if (isLoading) {
    return (
      <div role="status" className="flex items-center justify-center gap-2 py-16 text-body-md text-muted">
        <ComponentSpinner /> Cargando tarea…
      </div>
    )
  }

  return (
    <ComponentCard className="mx-auto max-w-xl">
      {isNotFound ? (
        <ComponentEmptyState
          icon="search_off"
          title="Esta tarea no existe"
          description="Puede que se haya eliminado o que el enlace sea incorrecto."
          action={
            <ComponentButton leftIcon={<ComponentIcon name="list" />} onClick={() => navigate(MAP_ROUTE_PATH.TASKS)}>
              Ver todas las tareas
            </ComponentButton>
          }
        />
      ) : (
        <ComponentEmptyState
          icon="cloud_off"
          title="No se pudo cargar la tarea"
          description={error}
          action={<ComponentButton onClick={onRetry}>Reintentar</ComponentButton>}
        />
      )}
    </ComponentCard>
  )
}
