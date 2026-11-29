import { apiClient } from '@core/lib'

/** DELETE /data — borra todas las tareas y restablece los ajustes. */
export function resetData(): Promise<void> {
  return apiClient.delete('/data')
}
