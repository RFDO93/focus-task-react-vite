import type { Category } from '@modules/categories/types'
import type { AsyncStatus } from './async-status'

export interface CategoriesState {
  status: AsyncStatus
  categories: Category[]
  error: string | null
}
