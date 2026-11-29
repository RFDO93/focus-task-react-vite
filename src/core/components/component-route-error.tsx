import { isRouteErrorResponse, useNavigate, useRouteError } from 'react-router'
import { MAP_ROUTE_PATH } from '@core/constants'
import { getErrorMessage } from '@core/utils'
import { ComponentButton, ComponentEmptyState, ComponentIcon } from '@shared/components'

/** Pantalla para rutas inexistentes (404) y errores de render no capturados. */
export function ComponentRouteError() {
  const error = useRouteError()
  const navigate = useNavigate()
  const notFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <title>{notFound ? 'Página no encontrada · Focus Task' : 'Error · Focus Task'}</title>
      <ComponentEmptyState
        icon={notFound ? 'explore_off' : 'error'}
        title={notFound ? 'Esta página no existe' : 'Algo ha fallado'}
        description={notFound ? 'Revisa la dirección o vuelve al inicio.' : getErrorMessage(error)}
        action={
          <ComponentButton leftIcon={<ComponentIcon name="home" />} onClick={() => navigate(MAP_ROUTE_PATH.HOME)}>
            Volver a Hoy
          </ComponentButton>
        }
      />
    </main>
  )
}
