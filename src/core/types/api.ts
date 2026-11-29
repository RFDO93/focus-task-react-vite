export type ApiMethod = 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE'

export type ApiQuery = Record<string, string | undefined>

export interface ApiRequest {
  method: ApiMethod
  /** Ruta relativa a la base de la API, p. ej. `/tasks/123`. */
  path: string
  query?: ApiQuery
  body?: unknown
}
