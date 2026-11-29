import { Link } from 'react-router'
import { LIST_NAV_ITEM, MAP_ROUTE_PATH } from '@core/constants'
import { useAuth } from '@core/hooks/use-auth'
import { cn, getUserDisplayName } from '@core/utils'
import type { ComponentSidebarContentProps } from '@core/types'
import { ComponentAvatar, ComponentIcon, ComponentIconButton } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'
import { ComponentLogo } from './component-logo'
import { ComponentPwaStatus } from './component-pwa-status'
import { ComponentSidebarLink } from './component-sidebar-link'

/** Contenido de la navegación lateral, compartido por el aside de escritorio y el drawer móvil. */
export function ComponentSidebarContent({ counts, onNavigate }: ComponentSidebarContentProps) {
  const { user, logout } = useAuth()
  const displayName = getUserDisplayName(user)

  return (
    <>
      <div className="flex flex-col gap-6">
        <ComponentLogo withTagline className="px-1" />

        <div className="flex items-center justify-between rounded-xl bg-surface p-2 shadow-tier1 dark:border dark:border-border dark:bg-surface-muted">
          <span className="flex items-center gap-1 text-label-md text-fg">
            <ComponentIcon name="calendar_today" size="sm" className="text-primary" />
            Hoy, Plan Activo
          </span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-label-sm text-primary">
            {counts.today} pendientes
          </span>
        </div>

        <nav aria-label="Principal" className="flex flex-col gap-1">
          {LIST_NAV_ITEM.map((item) => (
            <ComponentSidebarLink
              key={item.to}
              item={item}
              count={item.count ? counts[item.count] : undefined}
              onNavigate={onNavigate}
            />
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-2">
        <ComponentPwaStatus />
        <div className="flex items-center gap-1 rounded-xl bg-surface p-1 dark:border dark:border-border dark:bg-surface-muted">
          <Link
            to={`${MAP_ROUTE_PATH.SETTINGS}#cuenta`}
            onClick={onNavigate}
            className={cn('flex min-w-0 flex-1 items-center gap-2 rounded-xl p-1 pr-2 transition-colors hover:bg-surface-raised', FOCUS_RING)}
          >
            <ComponentAvatar name={displayName} src={user?.avatarUrl ?? undefined} />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-label-md text-fg">{displayName}</span>
              <span className="truncate text-label-sm text-muted">{user?.email}</span>
            </span>
            <ComponentIcon name="chevron_right" size="sm" className="text-muted" />
          </Link>
          <ComponentIconButton
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            size="sm"
            icon={<ComponentIcon name="logout" />}
            onClick={() => void logout()}
          />
        </div>
      </div>
    </>
  )
}
