import type { CategoryColor } from './category'

/** POST /categories — body. */
export interface CreateCategoryRequest {
  name: string
  color: CategoryColor
  icon?: string | null
}
