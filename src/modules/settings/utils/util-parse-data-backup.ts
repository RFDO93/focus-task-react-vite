import type { DataBackup } from '@modules/settings/types'

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** Valida el contenido de un archivo de copia. Lanza un Error con un mensaje legible si no es válido. */
export function parseDataBackup(text: string): DataBackup {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('El archivo no es un JSON válido')
  }
  if (!isObject(data) || data.version !== 1 || !Array.isArray(data.tasks) || !isObject(data.settings)) {
    throw new Error('El archivo no es una copia de Focus Task')
  }
  const invalid = data.tasks.some(
    (task) => !isObject(task) || typeof task.id !== 'string' || typeof task.title !== 'string' || !Array.isArray(task.subtasks),
  )
  if (invalid) throw new Error('La copia contiene tareas con un formato no válido')
  return data as unknown as DataBackup
}
