import type { Category } from './category'

/** PATCH /categories/:id — body. */
export type UpdateCategoryRequest = Partial<Pick<Category, 'name' | 'color' | 'icon' | 'order'>>
