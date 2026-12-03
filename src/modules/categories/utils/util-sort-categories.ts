import type { Category } from '@modules/categories/types'

/** Por `order` y, a igualdad, por fecha de creación. */
export function sortCategories(categories: readonly Category[]): Category[] {
  return [...categories].sort((a, b) => a.order - b.order || a.createdAt.localeCompare(b.createdAt))
}
