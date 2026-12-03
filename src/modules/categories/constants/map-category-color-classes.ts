import type { CategoryColor, CategoryColorClasses } from '@modules/categories/types'

/** Clases literales por color: Tailwind solo genera las que aparecen escritas tal cual en el código. */
export const MAP_CATEGORY_COLOR_CLASSES: Record<CategoryColor, CategoryColorClasses> = {
  slate: {
    badge: 'bg-cat-slate-bg text-cat-slate-text',
    dot: 'bg-cat-slate-text',
    iconBg: 'bg-cat-slate-bg text-cat-slate-text',
    swatch: 'bg-cat-slate-text',
  },
  indigo: {
    badge: 'bg-cat-indigo-bg text-cat-indigo-text',
    dot: 'bg-cat-indigo-text',
    iconBg: 'bg-cat-indigo-bg text-cat-indigo-text',
    swatch: 'bg-cat-indigo-text',
  },
  emerald: {
    badge: 'bg-cat-emerald-bg text-cat-emerald-text',
    dot: 'bg-cat-emerald-text',
    iconBg: 'bg-cat-emerald-bg text-cat-emerald-text',
    swatch: 'bg-cat-emerald-text',
  },
  amber: {
    badge: 'bg-cat-amber-bg text-cat-amber-text',
    dot: 'bg-cat-amber-text',
    iconBg: 'bg-cat-amber-bg text-cat-amber-text',
    swatch: 'bg-cat-amber-text',
  },
  rose: {
    badge: 'bg-cat-rose-bg text-cat-rose-text',
    dot: 'bg-cat-rose-text',
    iconBg: 'bg-cat-rose-bg text-cat-rose-text',
    swatch: 'bg-cat-rose-text',
  },
  sky: {
    badge: 'bg-cat-sky-bg text-cat-sky-text',
    dot: 'bg-cat-sky-text',
    iconBg: 'bg-cat-sky-bg text-cat-sky-text',
    swatch: 'bg-cat-sky-text',
  },
  violet: {
    badge: 'bg-cat-violet-bg text-cat-violet-text',
    dot: 'bg-cat-violet-text',
    iconBg: 'bg-cat-violet-bg text-cat-violet-text',
    swatch: 'bg-cat-violet-text',
  },
  orange: {
    badge: 'bg-cat-orange-bg text-cat-orange-text',
    dot: 'bg-cat-orange-text',
    iconBg: 'bg-cat-orange-bg text-cat-orange-text',
    swatch: 'bg-cat-orange-text',
  },
}
