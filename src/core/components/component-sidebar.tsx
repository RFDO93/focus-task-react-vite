import { cn } from '@core/utils'
import type { ComponentSidebarProps } from '@core/types'
import { ComponentSidebarContent } from './component-sidebar-content'

/** Aside fijo de escritorio (≥ lg). */
export function ComponentSidebar({ counts, hidden = false }: ComponentSidebarProps) {
  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-50 w-72 flex-col justify-between bg-surface-muted p-4 shadow-tier1 dark:border-r dark:border-border dark:bg-surface',
        hidden ? 'hidden' : 'hidden lg:flex',
      )}
    >
      <ComponentSidebarContent counts={counts} />
    </aside>
  )
}
