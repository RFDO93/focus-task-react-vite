import { useEffect, useMemo } from 'react'
import { categoriesStore, useStoreCategories } from '@core/store'
import { getErrorMessage } from '@core/utils'
import { getCategories } from '@modules/categories/services'
import { sortCategories } from '@modules/categories/utils'

let inFlight: Promise<void> | null = null

/** Carga (o recarga) las categorías en la caché global. Deduplica peticiones simultáneas. */
export function loadCategories(): Promise<void> {
  if (inFlight) return inFlight

  categoriesStore.setState((state) => ({
    ...state,
    // Si ya había datos, se refresca en segundo plano sin volver a "loading".
    status: state.status === 'ready' ? 'ready' : 'loading',
    error: null,
  }))

  inFlight = getCategories()
    .then((categories) =>
      categoriesStore.setState((state) => ({ ...state, status: 'ready', categories, error: null })),
    )
    .catch((error: unknown) =>
      categoriesStore.setState((state) => ({
        ...state,
        status: state.status === 'ready' ? 'ready' : 'error',
        error: getErrorMessage(error),
      })),
    )
    .finally(() => {
      inFlight = null
    })

  return inFlight
}

/** Vacía la caché (p. ej. al cerrar sesión). */
export function resetCategories() {
  categoriesStore.setState(() => ({ status: 'idle', categories: [], error: null }))
}

/** Categorías de la caché global, ordenadas; las pide al servicio la primera vez. */
export function useCategories() {
  const state = useStoreCategories()

  useEffect(() => {
    if (categoriesStore.getState().status === 'idle') void loadCategories()
  }, [])

  const categories = useMemo(() => sortCategories(state.categories), [state.categories])
  const byId = useMemo(() => new Map(categories.map((category) => [category.id, category])), [categories])

  return {
    categories,
    byId,
    status: state.status,
    error: state.error,
    isLoading: state.status === 'idle' || state.status === 'loading',
    reload: loadCategories,
  }
}
