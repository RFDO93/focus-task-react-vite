/**
 * Lleva el foco al primer campo con error. Busca por `name` (no por `aria-invalid`), porque al validar
 * el DOM aún no refleja los errores nuevos. El orden es el de los campos en el formulario.
 */
export function focusFirstError(form: HTMLFormElement, errors: Partial<Record<string, string>>): void {
  const field = Array.from(form.elements).find(
    (element): element is HTMLInputElement => element instanceof HTMLInputElement && Boolean(errors[element.name]),
  )
  field?.focus()
}
