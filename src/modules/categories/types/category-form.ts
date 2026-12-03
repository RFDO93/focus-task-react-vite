import type { CategoryColor } from './category'

export interface CategoryFormValues {
  name: string
  color: CategoryColor
  icon: string | null
}

export type CategoryFormErrors = Partial<Record<'name', string>>
