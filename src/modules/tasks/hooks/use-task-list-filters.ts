import { useState } from 'react'
import type { ChangeEvent } from 'react'
import { useLocation, useNavigationType, useSearchParams } from 'react-router'
import { DEFAULT_TASK_LIST_FILTERS } from '@modules/tasks/constants'
import type { TaskListFilters } from '@modules/tasks/types'
import { hasActiveTaskFilters, parseTaskListFilters, toTaskListSearchParams } from '@modules/tasks/utils'

/** Marca las navegaciones hechas por la propia Lista. */
const FROM_LIST_STATE = { fromTaskList: true }

/**
 * Filtros de la Lista guardados en la URL (`?estado=&categoria=&prioridad=&q=&orden=&archivadas=`).
 * El texto de búsqueda reemplaza la entrada del historial; el resto añade una nueva (funciona «Atrás»).
 */
export function useTaskListFilters() {
  const [searchParams, setSearchParams] = useSearchParams()
  const location = useLocation()
  const navigationType = useNavigationType()
  const filters = parseTaskListFilters(searchParams)

  // El buscador tiene su propio borrador: la URL se actualiza en una transición y va un paso por detrás.
  // Solo se copia la URL al borrador si el cambio viene de fuera (barra superior) o de Atrás/Adelante.
  const [searchValue, setSearchValue] = useState(filters.q)
  const [lastUrlQuery, setLastUrlQuery] = useState(filters.q)
  if (filters.q !== lastUrlQuery) {
    setLastUrlQuery(filters.q)
    const fromList = (location.state as typeof FROM_LIST_STATE | null)?.fromTaskList === true
    if (!fromList || navigationType === 'POP') setSearchValue(filters.q)
  }

  const update = (changes: Partial<TaskListFilters>, replace = false) => {
    setSearchParams((current) => toTaskListSearchParams({ ...parseTaskListFilters(current), ...changes }), {
      replace,
      preventScrollReset: true,
      state: FROM_LIST_STATE,
    })
  }

  const onSearchChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
    update({ q: event.target.value }, true)
  }

  return {
    filters,
    hasFilters: hasActiveTaskFilters(filters),
    searchValue,
    onSearchChange,
    onSearchClear: () => {
      setSearchValue('')
      update({ q: '' }, true)
    },
    setStatus: (status: TaskListFilters['status']) => update({ status, archived: false }),
    setCategory: (category: TaskListFilters['category']) => update({ category }),
    setPriority: (priority: TaskListFilters['priority']) => update({ priority }),
    setSort: (sort: TaskListFilters['sort']) => update({ sort }),
    setArchived: (archived: boolean) => update({ archived, status: DEFAULT_TASK_LIST_FILTERS.status }),
    reset: () => {
      setSearchValue('')
      update({ ...DEFAULT_TASK_LIST_FILTERS, sort: filters.sort })
    },
  }
}
