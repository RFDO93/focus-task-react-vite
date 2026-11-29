import { Outlet, ScrollRestoration } from 'react-router'
import { useLayout } from '@core/hooks/use-layout'
import { cn } from '@core/utils'
import { ComponentBottomNav } from './component-bottom-nav'
import { ComponentSidebar } from './component-sidebar'
import { ComponentTopBar } from './component-top-bar'

/** Esqueleto común: barra lateral (≥ lg), barra superior y barra inferior con FAB (< lg). */
export function ComponentLayout() {
  const { counts, searchRef, zenMode, goToNewTask, showNotifications, outletContext } = useLayout()

  return (
    <div className={cn('min-h-svh', !zenMode && 'lg:pl-72')}>
      <ComponentSidebar counts={counts} hidden={zenMode} />
      <ComponentTopBar
        searchRef={searchRef}
        onNewTask={goToNewTask}
        onNotifications={showNotifications}
        fullWidth={zenMode}
      />
      <main className="px-4 pt-[calc(4rem+1.5rem)] pb-[calc(6rem+env(safe-area-inset-bottom))] lg:px-6 lg:pb-6">
        <Outlet context={outletContext} />
      </main>
      <ComponentBottomNav onNewTask={goToNewTask} />
      <ScrollRestoration />
    </div>
  )
}
