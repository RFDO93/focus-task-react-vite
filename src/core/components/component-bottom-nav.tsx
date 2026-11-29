import { LIST_NAV_ITEM } from '@core/constants'
import { cn } from '@core/utils'
import type { ComponentBottomNavProps } from '@core/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'
import { ComponentBottomNavLink } from './component-bottom-nav-link'

export function ComponentBottomNav({ onNewTask }: ComponentBottomNavProps) {
  const middle = Math.ceil(LIST_NAV_ITEM.length / 2)

  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-0 bottom-0 z-50 flex h-[calc(4rem+env(safe-area-inset-bottom))] items-center justify-around bg-glass px-2 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgb(15_23_42/0.06)] backdrop-blur-xl lg:hidden dark:border-t dark:border-border"
    >
      {LIST_NAV_ITEM.slice(0, middle).map((item) => (
        <ComponentBottomNavLink key={item.to} item={item} />
      ))}
      <button
        type="button"
        onClick={onNewTask}
        aria-label="Nueva tarea"
        className={cn(
          '-mt-6 flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary shadow-tier3 transition-transform active:scale-90',
          FOCUS_RING,
        )}
      >
        <ComponentIcon name="add" size="lg" />
      </button>
      {LIST_NAV_ITEM.slice(middle).map((item) => (
        <ComponentBottomNavLink key={item.to} item={item} />
      ))}
    </nav>
  )
}
