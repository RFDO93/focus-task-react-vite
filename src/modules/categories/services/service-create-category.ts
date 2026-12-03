import { apiClient } from '@core/lib'
import type { Category, CreateCategoryRequest } from '@modules/categories/types'

/** POST /categories */
export function createCategory(input: CreateCategoryRequest): Promise<Category> {
  return apiClient.post<Category>('/categories', input)
}
