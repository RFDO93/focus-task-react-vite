export type CategoryColor = 'slate' | 'indigo' | 'emerald' | 'amber' | 'rose' | 'sky' | 'violet' | 'orange'

export type CategoryId = string

/** Valor de filtro para «Sin categoría» (`?categoria=none`). */
export type CategoryFilter = CategoryId | 'none'

export interface Category {
  id: CategoryId
  name: string
  color: CategoryColor
  /** Nombre de Material Symbols, o null sin icono. */
  icon: string | null
  order: number
  /** Tareas no archivadas con esta categoría (calculado por el servidor). */
  taskCount: number
  /** ISO 8601. */
  createdAt: string
  /** ISO 8601. */
  updatedAt: string
}

/** Aspecto de una categoría (sirve también para la vista previa sin guardar). */
export type CategoryAppearance = Pick<Category, 'name' | 'color' | 'icon'>

export interface CategoryColorClasses {
  /** Pill: fondo + texto. */
  badge: string
  /** Punto de color de los chips. */
  dot: string
  /** Círculo del icono en las tarjetas. */
  iconBg: string
  /** Muestra del selector de color. */
  swatch: string
}

export interface CategoryIconOption {
  name: string
  label: string
}
