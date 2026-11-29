import type { Category } from '@modules/tasks/types'

/** Color del punto de cada categoría (chips de selección). */
export const MAP_CATEGORY_DOT: Record<Category, string> = {
  trabajo: 'bg-cat-trabajo-text',
  personal: 'bg-cat-personal-text',
  salud: 'bg-cat-salud-text',
  estudio: 'bg-cat-estudio-text',
}
