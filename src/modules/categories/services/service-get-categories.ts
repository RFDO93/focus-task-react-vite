import { apiClient } from '@core/lib'
import type { Category } from '@modules/categories/types'

/** GET /categories */
export function getCategories(): Promise<Category[]> {
  return apiClient.get<Category[]>('/categories')
}
