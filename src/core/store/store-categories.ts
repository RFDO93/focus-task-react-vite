import { useSyncExternalStore } from 'react'
import { createStore } from '@core/lib'
import type { CategoriesState } from '@core/types'

/** Caché global de categorías. Solo la escriben los hooks de `modules/categories/hooks`. */
export const categoriesStore = createStore<CategoriesState>({ status: 'idle', categories: [], error: null })

export function useStoreCategories(): CategoriesState {
  return useSyncExternalStore(categoriesStore.subscribe, categoriesStore.getState)
}
