/** Configuración de la capa de datos: todas las peticiones van a `baseUrl` (backend real). */
export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL ?? '/api',
} as const
