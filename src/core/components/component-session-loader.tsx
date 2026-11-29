import type { ComponentSessionLoaderProps } from '@core/types'
import { ComponentButton, ComponentEmptyState, ComponentIcon, ComponentSpinner } from '@shared/components'
import { ComponentLogo } from './component-logo'

/** Pantalla completa mientras se recupera la sesión guardada, o si no se pudo recuperar. */
export function ComponentSessionLoader({ error, onRetry, onSignOut }: ComponentSessionLoaderProps) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-canvas p-6">
      <title>Focus Task</title>
      {error ? (
        <ComponentEmptyState
          icon="cloud_off"
          title="No se pudo recuperar tu sesión"
          description={error}
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <ComponentButton leftIcon={<ComponentIcon name="refresh" />} onClick={onRetry}>
                Reintentar
              </ComponentButton>
              <ComponentButton variant="ghost" onClick={onSignOut}>
                Iniciar sesión de nuevo
              </ComponentButton>
            </div>
          }
        />
      ) : (
        <>
          <ComponentLogo />
          <span role="status" className="flex items-center gap-2 text-body-md text-muted">
            <ComponentSpinner className="size-5 text-primary" />
            Recuperando tu sesión…
          </span>
        </>
      )}
    </main>
  )
}
