import { useCallback, useRef, useState } from 'react'
import { matchPath, useLocation, useNavigate } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import type { LayoutOutletContext } from '@core/types'
import { useToast } from '@shared/hooks'
import { useGlobalShortcuts } from './use-global-shortcuts'
import { useNavCounts } from './use-nav-counts'
import { useServiceWorkerToasts } from './use-service-worker-toasts'
import { useTaskReminders } from './use-task-reminders'

/** Orquesta el layout: contadores, modo Zen, menú lateral móvil, buscador y atajos globales. */
export function useLayout() {
  const navigate = useNavigate()
  const toast = useToast()
  const counts = useNavCounts()
  const searchRef = useRef<HTMLInputElement>(null)
  const [zenMode, setZenMode] = useState(false)
  const { pathname } = useLocation()
  // Ruta en la que se abrió el drawer: al navegar a otra (enlace, atajo o botón) queda cerrado.
  const [menuOpenAt, setMenuOpenAt] = useState<string | null>(null)
  const menuOpen = menuOpenAt === pathname
  // En el formulario de tarea el FAB sobra y taparía sus botones.
  const showNewTaskFab = ![MAP_ROUTE_PATH.TASK_NEW, MAP_ROUTE_PATH.TASK_EDIT].some((path) => matchPath(path, pathname))

  const openMenu = () => setMenuOpenAt(pathname)
  const closeMenu = useCallback(() => setMenuOpenAt(null), [])

  const goToNewTask = () => navigate(MAP_ROUTE_PATH.TASK_NEW)

  const toggleZen = () => {
    const next = !zenMode
    setZenMode(next)
    toast({ message: next ? 'Modo Zen activado · pulsa Z para salir' : 'Modo Zen desactivado', icon: 'self_improvement' })
  }

  const focusSearch = () => {
    const input = searchRef.current
    // En móvil el buscador está oculto: se abre la Lista, que tiene el suyo.
    if (input && input.offsetParent !== null) {
      input.focus()
      input.select()
    } else {
      navigate(MAP_ROUTE_PATH.TASKS)
    }
  }

  const showNotifications = () => toast({ message: 'No tienes notificaciones nuevas', icon: 'notifications' })

  useGlobalShortcuts({ onNewTask: goToNewTask, onSearch: focusSearch, onToggleZen: toggleZen })
  useServiceWorkerToasts()
  useTaskReminders()

  const outletContext: LayoutOutletContext = { zenMode, toggleZen }

  return {
    counts,
    searchRef,
    zenMode,
    toggleZen,
    menuOpen,
    openMenu,
    closeMenu,
    goToNewTask,
    showNewTaskFab,
    showNotifications,
    outletContext,
  }
}
