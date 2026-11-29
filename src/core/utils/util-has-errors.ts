/** `true` si algún campo del objeto de errores tiene mensaje. */
export function hasErrors(errors: Partial<Record<string, string>>): boolean {
  return Object.values(errors).some(Boolean)
}
