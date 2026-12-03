import type { CategoriesEmptyStateProps } from '@modules/categories/types'
import { ComponentButton, ComponentCard, ComponentEmptyState, ComponentIcon } from '@shared/components'

export function CategoriesEmptyState({ onCreate }: CategoriesEmptyStateProps) {
  return (
    <ComponentCard>
      <ComponentEmptyState
        icon="category"
        title="Aún no tienes categorías"
        description="Crea categorías para organizar tus tareas por área: trabajo, casa, estudios…"
        action={
          <ComponentButton leftIcon={<ComponentIcon name="add" />} onClick={onCreate}>
            Crear categoría
          </ComponentButton>
        }
      />
    </ComponentCard>
  )
}
