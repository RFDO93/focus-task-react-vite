import { apiClient } from '@core/lib'

/** DELETE /categories/:id */
export function deleteCategory(id: string): Promise<void> {
  return apiClient.delete(`/categories/${encodeURIComponent(id)}`)
}
