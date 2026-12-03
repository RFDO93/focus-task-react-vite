import type { ComponentPropsWithRef } from 'react'
import type { Category, CategoryAppearance, CategoryColor } from './category'

export interface CategoryPillProps extends ComponentPropsWithRef<'span'> {
  /** null = «Sin categoría» (pill neutra). */
  category: CategoryAppearance | null
}

export interface CategoryBadgeProps extends ComponentPropsWithRef<'span'> {
  /** Id de la categoría; null o desconocido = «Sin categoría». */
  categoryId: string | null
}

export interface CategoriesHeaderProps {
  categoryCount: number
  taskCount: number
  onCreate: () => void
}

export interface CategoriesGridProps {
  categories: Category[]
  counts: ReadonlyMap<string, number>
  uncategorizedCount: number
  isLoading: boolean
  error: string | null
  onRetry: () => void
  onCreate: () => void
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}

export interface CategoryCardProps {
  category: Category
  taskCount: number
  onEdit: (category: Category) => void
  onDelete: (category: Category) => void
}

export interface CategoryUncategorizedCardProps {
  taskCount: number
}

export interface CategoryFormDialogProps {
  open: boolean
  /** Categoría a editar, o null para crear una nueva. */
  category: Category | null
  onClose: () => void
  /** Se llama con la categoría guardada, antes de cerrar. */
  onSaved?: (category: Category) => void
}

export interface CategoryColorPickerProps {
  value: CategoryColor
  onValueChange: (color: CategoryColor) => void
}

export interface CategoryIconPickerProps {
  value: string | null
  color: CategoryColor
  onValueChange: (icon: string | null) => void
}

export interface CategoryDeleteDialogProps {
  category: Category | null
  taskCount: number
  isDeleting: boolean
  onConfirm: () => void
  onClose: () => void
}

export interface CategoriesEmptyStateProps {
  onCreate: () => void
}
