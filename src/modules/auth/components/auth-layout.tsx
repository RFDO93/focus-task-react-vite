import { Outlet } from 'react-router'
import { ComponentLogo } from '@core/components'
import { APP_VERSION } from '@core/constants'
import { useOnlineStatus } from '@core/hooks/use-online-status'
import { cn } from '@core/utils'
import { ComponentIcon } from '@shared/components'
import { AuthBrandPanel } from './auth-brand-panel'
import { AuthMobileBrand } from './auth-mobile-brand'

/** Esqueleto de las pantallas de acceso: panel de marca + tarjeta del formulario (diseño de Stitch). */
export function AuthLayout() {
  const online = useOnlineStatus()

  return (
    <div className="min-h-svh bg-canvas">
      <div className="mx-auto flex min-h-svh w-full max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="hidden items-center justify-between pb-8 lg:flex">
          <ComponentLogo withTagline />
          <span
            role="status"
            className="flex items-center gap-2 rounded-full bg-surface-muted px-3 py-1.5 text-label-md text-muted"
          >
            <ComponentIcon
              name={online ? 'cloud_done' : 'cloud_off'}
              filled
              size="sm"
              className={cn(online ? 'text-success' : 'text-danger')}
            />
            {online ? 'Conectado' : 'Sin conexión'}
          </span>
        </header>

        <div className="my-auto grid grid-cols-1 items-center gap-10 py-4 lg:grid-cols-12 lg:gap-14">
          <AuthBrandPanel className="hidden lg:col-span-6 lg:flex" />
          <main className="flex w-full flex-col items-center lg:col-span-6 lg:items-end">
            <AuthMobileBrand />
            <Outlet />
          </main>
        </div>

        <footer className="flex flex-col items-center justify-between gap-4 pt-8 text-body-sm text-subtle sm:flex-row">
          <span className="flex items-center gap-2 text-center sm:text-left">
            <span aria-hidden="true" className="inline-block size-2 rounded-full bg-success" />
            Tus tareas se sincronizan de forma segura con tu cuenta
          </span>
          <span className="text-label-sm">FocusTask v{APP_VERSION}</span>
        </footer>
      </div>
    </div>
  )
}
