import { Navigate, Outlet, useLocation } from 'react-router'
import { ComponentSessionLoader } from '@core/components/component-session-loader'
import { MAP_ROUTE_PATH } from '@core/constants'
import { useAuth } from '@core/hooks/use-auth'
import { getRedirectFrom } from '@core/utils'

/** Solo sin sesión (login, registro, recuperar): con sesión vuelve a la ruta pedida o a Inicio. */
export function RoutePublic() {
  const { status, bootError, retry, logout } = useAuth()
  const location = useLocation()

  if (status === 'checking') {
    return <ComponentSessionLoader error={bootError} onRetry={() => void retry()} onSignOut={() => void logout()} />
  }

  if (status === 'authenticated') return <Navigate to={getRedirectFrom(location.state) ?? MAP_ROUTE_PATH.HOME} replace />

  return <Outlet />
}
