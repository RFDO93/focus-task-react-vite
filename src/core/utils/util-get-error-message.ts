/** Mensaje legible de cualquier error capturado. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  if (typeof error === 'string') return error
  return 'Ha ocurrido un error inesperado'
}
