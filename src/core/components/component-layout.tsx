import { Outlet, ScrollRestoration } from 'react-router'
import { useLayout } from '@core/hooks/use-layout'
import { cn } from '@core/utils'
import { ComponentFab, ComponentIcon } from '@shared/components'
import { ComponentAside } from './component-aside'
import { ComponentTopBar } from './component-top-bar'

/**
 * Esqueleto común: aside fijo (≥ lg) o drawer lateral con hamburguesa (< lg) y barra superior, y FAB de nueva tarea abajo a la izquierda.
 * `ComponentBottomNav` queda desmontado (se conserva en el código, sin renderizar).
 */
export function ComponentLayout() {
  const {
    counts,
    searchRef,
    zenMode,
    menuOpen,
    openMenu,
    closeMenu,
    goToNewTask,
    showNewTaskFab,
    showNotifications,
    outletContext,
  } = useLayout()

  return (
    <div className={cn('min-h-svh', !zenMode && 'lg:pl-72')}>
      <ComponentAside counts={counts} hidden={zenMode} open={menuOpen} onClose={closeMenu} />
      <ComponentTopBar
        searchRef={searchRef}
        onNotifications={showNotifications}
        onOpenMenu={openMenu}
        fullWidth={zenMode}
      />
      <main className="px-4 pt-[calc(4rem+1.5rem)] pb-[calc(6rem+env(safe-area-inset-bottom))] lg:px-6 lg:pb-28">
        <Outlet context={outletContext} />
      </main>
      {showNewTaskFab && (
        <ComponentFab
          fixed={false}
          icon={<ComponentIcon name="add" />}
          onClick={goToNewTask}
          aria-label="Nueva tarea"
          aria-keyshortcuts="N"
          title="Nueva tarea (N)"
          className={cn(
            'fixed bottom-[calc(1.5rem+env(safe-area-inset-bottom))] left-[max(1.5rem,env(safe-area-inset-left))] z-40',
            // En escritorio se sitúa junto al aside fijo (salvo en modo Zen, que lo oculta).
            !zenMode && 'lg:left-[calc(18rem+1.5rem)]',
          )}
        />
      )}
      <ScrollRestoration />
    </div>
  )
}
