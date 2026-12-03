/** «1 tarea» / «N tareas». */
export function formatTaskCount(count: number): string {
  return `${count} ${count === 1 ? 'tarea' : 'tareas'}`
}
