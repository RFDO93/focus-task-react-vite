import type { HomeTaskListProps } from '@modules/home/types'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentIcon, ComponentSpinner } from '@shared/components'
import { HomeTaskItem } from './home-task-item'

export function HomeTaskList({
  tasks,
  todayKey,
  isLoading,
  error,
  isEmpty,
  filter,
  zenMode,
  onRetry,
  onToggle,
  onSnooze,
  onOpen,
  onQuickAdd,
}: HomeTaskListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 py-12 text-body-md text-muted" role="status">
        <ComponentSpinner /> Cargando tareas…
      </div>
    )
  }

  if (error) {
    return (
      <ComponentCard>
        <ComponentEmptyState
          icon="cloud_off"
          title="No se pudieron cargar las tareas"
          description={error}
          action={<ComponentButton onClick={onRetry}>Reintentar</ComponentButton>}
        />
      </ComponentCard>
    )
  }

  if (isEmpty) {
    return (
      <ComponentCard>
        <ComponentEmptyState
          icon="wb_sunny"
          title="Un día despejado"
          description="No tienes tareas para hoy. Añade la primera y empieza con calma."
          action={
            <ComponentButton leftIcon={<ComponentIcon name="add" />} onClick={onQuickAdd}>
              Añadir tarea para hoy
            </ComponentButton>
          }
        />
      </ComponentCard>
    )
  }

  if (tasks.length === 0) {
    const message = zenMode
      ? 'Nada urgente pendiente. Disfruta del foco.'
      : filter === 'completed'
        ? 'Todavía no has completado ninguna tarea hoy.'
        : 'Has completado todas las tareas de hoy.'
    return <ComponentEmptyState layout="inline" icon="spa" title={message} />
  }

  return (
    <div className="flex flex-col gap-2">
      <ul className="flex flex-col gap-2">
        {tasks.map((task) => (
          <li key={task.id}>
            <HomeTaskItem task={task} todayKey={todayKey} onToggle={onToggle} onSnooze={onSnooze} onOpen={onOpen} />
          </li>
        ))}
      </ul>
      <p className="mt-2 flex flex-col items-center gap-1 rounded-xl bg-surface/50 p-4 text-center text-label-sm text-muted">
        <ComponentIcon name="spa" size="lg" className="text-border-strong" />
        Has planificado conscientemente tus prioridades.
      </p>
    </div>
  )
}
