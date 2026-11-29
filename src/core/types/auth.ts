import type { User } from './user'

export interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
  /** Segundos de vida del accessToken. */
  expiresIn: number
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name?: string
}

export interface UpdateMeRequest {
  name?: string
  avatarUrl?: string | null
}

export interface ChangePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface ForgotPasswordRequest {
  email: string
}

export interface ResetPasswordRequest {
  token: string
  newPassword: string
}

export type AuthStatus = 'checking' | 'authenticated' | 'anonymous'

/** Sesión en el cliente: el accessToken vive en memoria y el refreshToken en `localStorage`/`sessionStorage`. */
export interface AuthSession {
  status: AuthStatus
  user: User | null
}
