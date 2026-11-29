/** id del mensaje de error o de ayuda para `aria-describedby`. */
export function describedBy(id: string, hasError: boolean, hasHint: boolean): string | undefined {
  if (hasError) return `${id}-error`
  if (hasHint) return `${id}-hint`
  return undefined
}
