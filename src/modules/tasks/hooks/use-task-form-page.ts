import { useParams } from 'react-router'
import type { TaskFormMode } from '@modules/tasks/types'
import { useTask } from './use-task'

/** Página del formulario: decide crear/editar por la ruta y carga la tarea al editar. */
export function useTaskFormPage() {
  const { id } = useParams()
  const mode: TaskFormMode = id ? 'edit' : 'create'
  const { task, isLoading, isNotFound, error, status, reload } = useTask(id)

  return {
    mode,
    task,
    isLoading: mode === 'edit' && isLoading,
    isNotFound: mode === 'edit' && isNotFound,
    error: mode === 'edit' && status === 'error' ? error : null,
    reload: () => void reload(),
  }
}
