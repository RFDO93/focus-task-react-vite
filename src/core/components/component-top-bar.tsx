import { Link } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useAuth } from '@core/hooks/use-auth'
import { useTopBarSearch } from '@core/hooks/use-top-bar-search'
import { cn, formatLongDate, getUserDisplayName } from '@core/utils'
import type { ComponentTopBarProps } from '@core/types'
import { ComponentAvatar, ComponentIcon, ComponentIconButton, ComponentKbd } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'
import { ComponentLogo } from './component-logo'

export function ComponentTopBar({ searchRef, onNotifications, onOpenMenu, fullWidth = false }: ComponentTopBarProps) {
  const { query, setQuery, submit, onKeyDown } = useTopBarSearch()
  const { user } = useAuth()

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-40 flex h-16 items-center justify-between gap-4 bg-glass px-4 shadow-tier1 backdrop-blur-xl lg:px-6 dark:border-b dark:border-border',
        !fullWidth && 'lg:left-72',
      )}
    >
      <div className={cn('flex items-center gap-2', !fullWidth && 'lg:hidden')}>
        <ComponentIconButton
          aria-label="Abrir menú"
          aria-haspopup="dialog"
          icon={<ComponentIcon name="menu" />}
          round
          onClick={onOpenMenu}
          className="lg:hidden"
        />
        <Link to={MAP_ROUTE_PATH.HOME} className={cn('rounded-lg', FOCUS_RING)}>
          <ComponentLogo />
        </Link>
      </div>

      <form
        role="search"
        onSubmit={submit}
        className="hidden w-72 items-center gap-1 rounded-xl bg-surface px-2 py-1.5 shadow-tier1 dark:border dark:border-border focus-within:ring-[3px] focus-within:ring-focus-ring md:flex lg:w-96"
      >
        <ComponentIcon name="search" className="text-muted" />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Buscar tareas"
          placeholder="Buscar tareas o etiquetas…"
          className="w-full bg-transparent text-body-md text-fg outline-none placeholder:text-subtle [&::-webkit-search-cancel-button]:hidden"
        />
        <ComponentKbd aria-hidden>⌘K</ComponentKbd>
      </form>

      <div className="flex items-center gap-2">
        <span className="hidden items-center gap-1 rounded-full bg-surface-muted px-2 py-1 text-label-sm text-fg sm:flex">
          <ComponentIcon name="event" size="sm" className="text-primary" />
          <time dateTime={new Date().toISOString().slice(0, 10)}>{formatLongDate(new Date())}</time>
        </span>
        <ComponentIconButton
          aria-label="Notificaciones"
          icon={<ComponentIcon name="notifications" />}
          round
          onClick={onNotifications}
        />
        <Link
          to={`${MAP_ROUTE_PATH.SETTINGS}#cuenta`}
          aria-label="Tu cuenta y ajustes"
          className={cn('rounded-full', FOCUS_RING)}
        >
          <ComponentAvatar name={getUserDisplayName(user)} src={user?.avatarUrl ?? undefined} ring />
        </Link>
      </div>
    </header>
  )
}
