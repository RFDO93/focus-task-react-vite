import { Navigate, Outlet, useLocation } from 'react-router'
import { ComponentSessionLoader } from '@core/components/component-session-loader'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useAuth } from '@core/hooks/use-auth'
import type { RouteRedirectState } from '@core/types'

/** Solo con sesión: si no la hay, va al login y recuerda la ruta pedida para volver después. */
export function RoutePrivate() {
  const { status, bootError, retry, logout } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return <ComponentSessionLoader error={bootError} onRetry={() => void retry()} onSignOut={() => void logout()} />
  }

  if (status === 'anonymous') {
    const state: RouteRedirectState = { from: `${location.pathname}${location.search}${location.hash}` }
    return <Navigate to={MAP_ROUTE_PATH.LOGIN} replace state={state} />
  }

  return <Outlet />
}
