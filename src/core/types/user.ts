/** Usuario autenticado (`GET /auth/me`). */
export interface User {
  id: string
  /** Guardado en minúsculas. */
  email: string
  /** Puede ser "". */
  name: string
  avatarUrl: string | null
  /** ISO 8601. */
  createdAt: string
}
