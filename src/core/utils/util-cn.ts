import type { ClassValue } from '@core/types'

/** Une clases condicionales ignorando valores falsy. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(' ')
}
