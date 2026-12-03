import { normalizeText } from '@core/utils'
import { CATEGORY_LIMIT, CATEGORY_NAME_MAX_LENGTH } from '@modules/categories/constants'
import type { Category, CategoryFormErrors, CategoryFormValues } from '@modules/categories/types'

/**
 * Mismas reglas que el backend: nombre obligatorio, máx. 40 caracteres, único sin distinguir
 * mayúsculas ni tildes, y como mucho 50 categorías al crear.
 */
export function validateCategoryForm(
  values: CategoryFormValues,
  categories: readonly Category[],
  editingId?: string,
): CategoryFormErrors {
  const name = values.name.trim()
  if (!name) return { name: 'El nombre es obligatorio' }
  if (name.length > CATEGORY_NAME_MAX_LENGTH) {
    return { name: `El nombre no puede superar los ${CATEGORY_NAME_MAX_LENGTH} caracteres` }
  }
  const normalized = normalizeText(name)
  if (categories.some((category) => category.id !== editingId && normalizeText(category.name) === normalized)) {
    return { name: 'Ya tienes una categoría con ese nombre' }
  }
  if (!editingId && categories.length >= CATEGORY_LIMIT) {
    return { name: `Has alcanzado el máximo de ${CATEGORY_LIMIT} categorías` }
  }
  return {}
}
