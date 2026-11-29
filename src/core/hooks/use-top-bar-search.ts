import { useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { useNavigate } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'

/** Buscador de la barra superior: al enviar abre la Lista con `?q=`. */
export function useTopBarSearch() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const q = query.trim()
    navigate({ pathname: MAP_ROUTE_PATH.TASKS, search: q ? `?${new URLSearchParams({ q })}` : '' })
  }

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Escape') return
    setQuery('')
    event.currentTarget.blur()
  }

  return { query, setQuery, submit, onKeyDown }
}
