import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { ComponentLayout, ComponentRouteError } from '@core/components'
import { MAP_ROUTE_PATH } from '@core/constants'
import { PageHome } from '@modules/home/page'
import { RoutePrivate } from './route-private'
import { RoutePublic } from './route-public'

// Inicio va en el bundle principal; el resto de pantallas se cargan bajo demanda (un chunk por módulo).
const lazyTasks = (name: 'PageTasks' | 'PageTaskDetail' | 'PageTaskForm') => async () => ({
  Component: (await import('@modules/tasks/page'))[name],
})

const lazyAuth = (name: 'PageLogin' | 'PageRegister' | 'PageForgotPassword' | 'PageResetPassword') => async () => ({
  Component: (await import('@modules/auth/page'))[name],
})

const lazyAuthLayout = async () => ({ Component: (await import('@modules/auth/components')).AuthLayout })

const router = createBrowserRouter([
  {
    ErrorBoundary: ComponentRouteError,
    children: [
      {
        // Sin sesión: login, registro y recuperar contraseña.
        Component: RoutePublic,
        children: [
          {
            lazy: lazyAuthLayout,
            children: [
              { path: MAP_ROUTE_PATH.LOGIN, lazy: lazyAuth('PageLogin') },
              { path: MAP_ROUTE_PATH.REGISTER, lazy: lazyAuth('PageRegister') },
              { path: MAP_ROUTE_PATH.FORGOT_PASSWORD, lazy: lazyAuth('PageForgotPassword') },
            ],
          },
        ],
      },
      {
        // El enlace del email funciona con o sin sesión abierta.
        lazy: lazyAuthLayout,
        children: [{ path: MAP_ROUTE_PATH.RESET_PASSWORD, lazy: lazyAuth('PageResetPassword') }],
      },
      {
        Component: RoutePrivate,
        children: [
          {
            Component: ComponentLayout,
            children: [
              { path: MAP_ROUTE_PATH.HOME, Component: PageHome },
              { path: MAP_ROUTE_PATH.TASKS, lazy: lazyTasks('PageTasks') },
              { path: MAP_ROUTE_PATH.TASK_NEW, lazy: lazyTasks('PageTaskForm') },
              { path: MAP_ROUTE_PATH.TASK_DETAIL, lazy: lazyTasks('PageTaskDetail') },
              { path: MAP_ROUTE_PATH.TASK_EDIT, lazy: lazyTasks('PageTaskForm') },
              {
                path: MAP_ROUTE_PATH.CATEGORIES,
                lazy: async () => ({ Component: (await import('@modules/categories/page')).PageCategories }),
              },
              {
                path: MAP_ROUTE_PATH.SETTINGS,
                lazy: async () => ({ Component: (await import('@modules/settings/page')).PageSettings }),
              },
              ...(import.meta.env.DEV
                ? [
                    {
                      // Vitrina de componentes: solo en desarrollo y fuera del bundle de producción.
                      path: MAP_ROUTE_PATH.SHOWCASE,
                      lazy: async () => ({ Component: (await import('@modules/showcase/page')).PageShowcase }),
                    },
                  ]
                : []),
            ],
          },
        ],
      },
    ],
  },
])

export function RouteApp() {
  return <RouterProvider router={router} />
}
