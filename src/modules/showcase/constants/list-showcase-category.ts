import type { CategoryAppearance } from '@modules/categories/types'

/** Categorías de ejemplo (las mismas que se crean por defecto) para el catálogo de componentes. */
export const LIST_SHOWCASE_CATEGORY: readonly (CategoryAppearance & { id: string })[] = [
  { id: 'trabajo', name: 'Trabajo', color: 'slate', icon: 'work' },
  { id: 'personal', name: 'Personal', color: 'indigo', icon: 'person' },
  { id: 'salud', name: 'Salud', color: 'emerald', icon: 'favorite' },
  { id: 'estudio', name: 'Estudio', color: 'amber', icon: 'school' },
  { id: 'hogar', name: 'Hogar', color: 'rose', icon: 'home' },
  { id: 'viajes', name: 'Viajes', color: 'sky', icon: 'flight' },
  { id: 'ideas', name: 'Ideas', color: 'violet', icon: null },
  { id: 'compras', name: 'Compras', color: 'orange', icon: 'shopping_cart' },
]
