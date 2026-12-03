import { apiClient } from '@core/lib'
import type { Category, UpdateCategoryRequest } from '@modules/categories/types'

/** PATCH /categories/:id */
export function updateCategory(id: string, changes: UpdateCategoryRequest): Promise<Category> {
  return apiClient.patch<Category>(`/categories/${encodeURIComponent(id)}`, changes)
}
