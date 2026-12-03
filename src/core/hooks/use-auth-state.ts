import { useCallback, useEffect, useState } from 'react'
import { ApiError, tokenStorage } from '@core/lib'
import {
  changePassword as changePasswordService,
  login as loginService,
  logout as logoutService,
  refreshSession,
  register as registerService,
  updateMe,
} from '@core/services'
import { categoriesStore, tasksStore } from '@core/store'
import type {
  AuthResponse,
  AuthSession,
  ChangePasswordRequest,
  LoginRequest,
  RegisterRequest,
  UpdateMeRequest,
} from '@core/types'
import { getErrorMessage } from '@core/utils'

/** Vacía las cachés de datos del usuario anterior para no mostrarlos a otra cuenta. */
function clearUserData() {
  tasksStore.setState(() => ({ status: 'idle', tasks: [], error: null }))
  categoriesStore.setState(() => ({ status: 'idle', categories: [], error: null }))
}

function initialSession(): AuthSession {
  return { status: tokenStorage.getRefreshToken() ? 'checking' : 'anonymous', user: null }
}

/** Sesión del usuario. Lo usa solo `AuthProvider`; el resto de la app usa `useAuth`. */
export function useAuthState() {
  const [session, setSession] = useState<AuthSession>(initialSession)
  /** Error al recuperar la sesión al arrancar (p. ej. sin conexión); el token se conserva para reintentar. */
  const [bootError, setBootError] = useState<string | null>(null)

  const endSession = useCallback(() => {
    clearUserData()
    setSession({ status: 'anonymous', user: null })
  }, [])

  // Refresh rechazado o logout en otra pestaña.
  useEffect(() => tokenStorage.onExpired(endSession), [endSession])

  const applyRestored = useCallback((auth: AuthResponse) => setSession({ status: 'authenticated', user: auth.user }), [])

  const applyRestoreError = useCallback((reason: unknown) => {
    // Un 401 ya ha cerrado la sesión (onExpired). Cualquier otro error (p. ej. sin conexión) permite reintentar.
    if (!(reason instanceof ApiError && reason.status === 401)) setBootError(getErrorMessage(reason))
  }, [])

  /** Vuelve a intentar recuperar la sesión guardada tras un error al arrancar. */
  const retry = useCallback(async () => {
    setBootError(null)
    await refreshSession().then(applyRestored, applyRestoreError)
  }, [applyRestored, applyRestoreError])

  useEffect(() => {
    if (!tokenStorage.getRefreshToken()) return
    let cancelled = false
    // En StrictMode el efecto corre dos veces, pero ambas usan el mismo refresh en curso (el token rota en cada uso).
    refreshSession().then(
      (auth) => {
        if (!cancelled) applyRestored(auth)
      },
      (reason: unknown) => {
        if (!cancelled) applyRestoreError(reason)
      },
    )
    return () => {
      cancelled = true
    }
  }, [applyRestored, applyRestoreError])

  const start = useCallback((auth: AuthResponse, remember: boolean) => {
    clearUserData()
    tokenStorage.save(auth, remember)
    setSession({ status: 'authenticated', user: auth.user })
  }, [])

  const login = useCallback(
    async (request: LoginRequest, remember: boolean) => start(await loginService(request), remember),
    [start],
  )

  const register = useCallback(
    async (request: RegisterRequest, remember: boolean) => start(await registerService(request), remember),
    [start],
  )

  const logout = useCallback(async () => {
    const refreshToken = tokenStorage.getRefreshToken()
    tokenStorage.clear()
    endSession()
    // Idempotente: si falla (sin conexión) el token local ya está borrado.
    if (refreshToken) await logoutService(refreshToken).catch(() => undefined)
  }, [endSession])

  const updateProfile = useCallback(async (changes: UpdateMeRequest) => {
    const user = await updateMe(changes)
    setSession((current) => ({ ...current, user }))
  }, [])

  const changePassword = useCallback(async (request: ChangePasswordRequest) => {
    const auth = await changePasswordService(request)
    tokenStorage.save(auth)
    setSession({ status: 'authenticated', user: auth.user })
  }, [])

  return { ...session, bootError, retry, login, register, logout, updateProfile, changePassword }
}
