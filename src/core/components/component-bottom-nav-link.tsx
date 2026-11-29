import { NavLink } from 'react-router'
import { cn } from '@core/utils'
import type { ComponentBottomNavLinkProps } from '@core/types'
import { ComponentIcon } from '@shared/components'
import { FOCUS_RING } from '@shared/constants'

export function ComponentBottomNavLink({ item }: ComponentBottomNavLinkProps) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          'flex flex-1 flex-col items-center justify-center gap-0.5 rounded-lg py-1 text-label-sm transition-colors',
          isActive ? 'text-primary' : 'text-muted hover:text-fg',
          FOCUS_RING,
        )
      }
    >
      {({ isActive }) => (
        <>
          <ComponentIcon name={item.icon} filled={isActive} size="lg" />
          {item.shortLabel}
        </>
      )}
    </NavLink>
  )
}
