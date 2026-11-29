import type { ReactNode } from 'react'
import type { AuthStatus, ChangePasswordRequest, LoginRequest, RegisterRequest, UpdateMeRequest } from './auth'
import type { User } from './user'

export interface AuthContextValue {
  status: AuthStatus
  user: User | null
  /** Error al recuperar la sesión guardada al arrancar (p. ej. sin conexión). */
  bootError: string | null
  /** Reintenta recuperar la sesión guardada. */
  retry: () => Promise<void>
  /** `remember`: guarda la sesión al cerrar el navegador (`localStorage`); si no, solo dura la pestaña. */
  login: (request: LoginRequest, remember: boolean) => Promise<void>
  register: (request: RegisterRequest, remember: boolean) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (changes: UpdateMeRequest) => Promise<void>
  /** Cierra las demás sesiones; este dispositivo recibe una sesión nueva. */
  changePassword: (request: ChangePasswordRequest) => Promise<void>
}

export interface AuthProviderProps {
  children: ReactNode
}
