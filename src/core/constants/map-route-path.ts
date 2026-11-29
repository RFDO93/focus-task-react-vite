/** Rutas de la app. Para rutas con parámetros usa `generatePath` de react-router. */
export const MAP_ROUTE_PATH = {
  HOME: '/',
  TASKS: '/tareas',
  TASK_NEW: '/tareas/nueva',
  TASK_DETAIL: '/tareas/:id',
  TASK_EDIT: '/tareas/:id/editar',
  CATEGORIES: '/categorias',
  SETTINGS: '/ajustes',
  SHOWCASE: '/componentes',
  LOGIN: '/iniciar-sesion',
  REGISTER: '/crear-cuenta',
  FORGOT_PASSWORD: '/recuperar-contrasena',
  /** Fijada por el backend: el email de recuperación enlaza a `<APP_URL>/restablecer-contrasena?token=…`. */
  RESET_PASSWORD: '/restablecer-contrasena',
} as const
