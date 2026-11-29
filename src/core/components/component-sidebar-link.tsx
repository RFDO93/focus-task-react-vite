import { NavLink } from 'react-router'
import { cn } from '@core/utils'
import type { ComponentSidebarLinkProps } from '@core/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

export function ComponentSidebarLink({ item, count, onNavigate }: ComponentSidebarLinkProps) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          'flex items-center justify-between rounded-xl px-4 py-2 text-label-lg transition-colors',
          isActive
            ? 'bg-primary text-on-primary shadow-[0_4px_12px_color-mix(in_srgb,var(--primary)_25%,transparent)]'
            : 'text-muted hover:bg-surface hover:text-fg',
          FOCUS_RING,
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className="flex items-center gap-2">
            <ComponentIcon name={item.icon} filled={isActive} />
            {item.label}
          </span>
          {count !== undefined && count > 0 && (
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-label-sm',
                isActive ? 'bg-on-primary/20 text-on-primary' : 'text-muted',
              )}
            >
              {count}
            </span>
          )}
        </>
      )}
    </NavLink>
  )
}
