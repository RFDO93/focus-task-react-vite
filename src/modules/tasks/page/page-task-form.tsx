import { TaskEditor, TaskPageHeader, TaskPageStatus } from '@modules/tasks/components'
import { useTaskFormPage } from '@modules/tasks/hooks'

export function PageTaskForm() {
  const page = useTaskFormPage()
  const title = page.mode === 'create' ? 'Nueva Tarea' : 'Editar Tarea'
  const ready = page.mode === 'create' || page.task !== null

  return (
    <>
      <title>{`${title} · Focus Task`}</title>
      <TaskPageHeader title="Gestión de Tarea" taskId={page.task?.id} />
      {ready ? (
        // La key reinicia el formulario si cambia la tarea (p. ej. de editar a nueva).
        <TaskEditor key={page.task?.id ?? 'new'} mode={page.mode} task={page.task} />
      ) : (
        <TaskPageStatus
          isLoading={page.isLoading}
          isNotFound={page.isNotFound}
          error={page.error}
          onRetry={page.reload}
        />
      )}
    </>
  )
}
