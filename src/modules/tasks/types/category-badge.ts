import type { ComponentPropsWithRef } from 'react'
import type { Category } from './task'

export interface CategoryBadgeProps extends ComponentPropsWithRef<'span'> {
  category: Category
}
