import { useEffect, useEffectEvent } from 'react'
import type { GlobalShortcutHandlers } from '@core/types'
import { isTypingTarget } from '@core/utils'

/**
 * Atajos globales: `N` nueva tarea, `⌘K`/`Ctrl+K` buscar, `Z` modo Zen.
 * `N` y `Z` se ignoran al escribir en un campo o con un diálogo abierto.
 */
export function useGlobalShortcuts(handlers: GlobalShortcutHandlers) {
  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.defaultPrevented || event.isComposing) return
    const key = event.key.toLowerCase()

    if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && key === 'k') {
      event.preventDefault()
      handlers.onSearch()
      return
    }

    if (event.metaKey || event.ctrlKey || event.altKey || event.repeat) return
    if (isTypingTarget(event.target) || document.querySelector('dialog[open]')) return

    if (key === 'n') {
      event.preventDefault()
      handlers.onNewTask()
    } else if (key === 'z') {
      event.preventDefault()
      handlers.onToggleZen()
    }
  })

  useEffect(() => {
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
}
