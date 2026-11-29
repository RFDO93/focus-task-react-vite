import { API_CONFIG } from '@core/config'
import { REFRESH_LOCK_NAME } from '@core/constants'
import type { ApiQuery, ApiRequest, AuthResponse } from '@core/types'
import { ApiError } from './lib-api-error'
import { tokenStorage } from './lib-token-storage'

/** Rutas `/auth/*` que sí exigen token (el resto de `/auth/*` son públicas). */
const PROTECTED_AUTH_PATHS = new Set(['/auth/me', '/auth/change-password'])

function isProtected(path: string): boolean {
  return !path.startsWith('/auth/') || PROTECTED_AUTH_PATHS.has(path)
}

function readErrorMessage(data: unknown, fallback: string): string {
  if (typeof data === 'object' && data !== null && 'message' in data && typeof data.message === 'string') {
    return data.message
  }
  return fallback
}

async function send<T>({ method, path, query, body }: ApiRequest, accessToken: string | null): Promise<T> {
  const url = new URL(`${API_CONFIG.baseUrl.replace(/\/$/, '')}${path}`, window.location.origin)
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined) url.searchParams.set(key, value)
  })

  const headers: Record<string, string> = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (accessToken) headers.Authorization = `Bearer ${accessToken}`

  let response: Response
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new ApiError(0, 'Sin conexión con el servidor')
  }

  if (!response.ok) {
    const data: unknown = await response.json().catch(() => null)
    throw new ApiError(response.status, readErrorMessage(data, response.statusText))
  }

  if (response.status === 204) return undefined as T
  // Frontera de red: el contrato de la API define la forma de T.
  return (await response.json()) as T
}

/** Ejecuta `task` en exclusiva entre pestañas (Web Locks); sin soporte, en exclusiva solo en esta pestaña. */
function withRefreshLock<T>(task: () => Promise<T>): Promise<T> {
  if (typeof navigator !== 'undefined' && 'locks' in navigator) {
    return navigator.locks.request(REFRESH_LOCK_NAME, task)
  }
  return task()
}

let inFlightRefresh: Promise<AuthResponse> | null = null

/**
 * Canjea el refreshToken por una sesión nueva. Un único refresh a la vez: el token rota en cada uso y
 * reutilizar uno ya canjeado cierra todas las sesiones. Si el servidor lo rechaza, la sesión caduca.
 */
function refreshSession(): Promise<AuthResponse> {
  inFlightRefresh ??= withRefreshLock(async () => {
    // Dentro del lock se relee el token: otra pestaña puede haberlo rotado mientras se esperaba.
    const refreshToken = tokenStorage.getRefreshToken()
    if (!refreshToken) throw new ApiError(401, 'La sesión ha caducado, vuelve a iniciar sesión')
    const auth = await send<AuthResponse>({ method: 'POST', path: '/auth/refresh', body: { refreshToken } }, null)
    tokenStorage.save(auth)
    return auth
  })
    .catch((error: unknown) => {
      if (error instanceof ApiError && error.status === 401) tokenStorage.expire()
      throw error
    })
    .finally(() => {
      inFlightRefresh = null
    })

  return inFlightRefresh
}

async function request<T>(req: ApiRequest): Promise<T> {
  if (!isProtected(req.path)) return send<T>(req, tokenStorage.getAccessToken())

  // Tras recargar no hay accessToken en memoria: se renueva antes de pedir, en lugar de esperar al 401.
  if (tokenStorage.needsRefresh() && tokenStorage.getRefreshToken()) await refreshSession()

  try {
    return await send<T>(req, tokenStorage.getAccessToken())
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error
    if (!tokenStorage.getRefreshToken()) {
      tokenStorage.expire()
      throw error
    }
    // Un solo reintento con la sesión renovada.
    await refreshSession()
    return send<T>(req, tokenStorage.getAccessToken())
  }
}

/** Cliente único de la API. Los servicios solo hablan con él. */
export const apiClient = {
  get: <T>(path: string, query?: ApiQuery) => request<T>({ method: 'GET', path, query }),
  post: <T>(path: string, body?: unknown) => request<T>({ method: 'POST', path, body }),
  patch: <T>(path: string, body: unknown) => request<T>({ method: 'PATCH', path, body }),
  put: <T>(path: string, body: unknown) => request<T>({ method: 'PUT', path, body }),
  delete: <T = void>(path: string) => request<T>({ method: 'DELETE', path }),
  /** `POST /auth/refresh` compartido con los reintentos automáticos. */
  refreshSession,
}
