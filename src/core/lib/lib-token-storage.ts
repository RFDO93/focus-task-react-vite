import { ACCESS_TOKEN_MARGIN_MS, REFRESH_TOKEN_KEY } from '@core/constants'
import type { AuthResponse } from '@core/types'

let accessToken: string | null = null
let accessExpiresAt = 0
const expiredListeners = new Set<() => void>()

function safeGet(storage: Storage): string | null {
  try {
    return storage.getItem(REFRESH_TOKEN_KEY)
  } catch {
    return null
  }
}

function safeRemove(storage: Storage) {
  try {
    storage.removeItem(REFRESH_TOKEN_KEY)
  } catch {
    // Sin almacenamiento: no hay nada que borrar.
  }
}

/** `true` si el refreshToken vive en `localStorage` (el usuario marcó «Recordar sesión»). */
function isRemembered(): boolean {
  return safeGet(localStorage) !== null
}

/**
 * Tokens de la sesión. El accessToken solo vive en memoria; el refreshToken se persiste en
 * `localStorage` (recordar) o `sessionStorage` (solo esta pestaña) y se lee siempre del almacén,
 * porque otra pestaña puede haberlo rotado.
 */
export const tokenStorage = {
  getAccessToken(): string | null {
    return accessToken
  },

  /** `true` si no hay accessToken o está a punto de caducar. */
  needsRefresh(): boolean {
    return accessToken === null || Date.now() >= accessExpiresAt - ACCESS_TOKEN_MARGIN_MS
  },

  getRefreshToken(): string | null {
    return safeGet(localStorage) ?? safeGet(sessionStorage)
  },

  /** Guarda una sesión nueva. Sin `remember`, conserva el almacén que ya se estaba usando. */
  save(auth: AuthResponse, remember: boolean = isRemembered()): void {
    accessToken = auth.accessToken
    accessExpiresAt = Date.now() + auth.expiresIn * 1000
    const target = remember ? localStorage : sessionStorage
    safeRemove(remember ? sessionStorage : localStorage)
    try {
      target.setItem(REFRESH_TOKEN_KEY, auth.refreshToken)
    } catch {
      // Sin almacenamiento: la sesión dura mientras la página siga abierta.
    }
  },

  /** Borra los tokens locales (logout). No avisa a los suscriptores. */
  clear(): void {
    accessToken = null
    accessExpiresAt = 0
    safeRemove(localStorage)
    safeRemove(sessionStorage)
  },

  /** La sesión ya no vale (refresh rechazado o logout en otra pestaña): borra y avisa. */
  expire(): void {
    tokenStorage.clear()
    expiredListeners.forEach((listener) => listener())
  },

  onExpired(listener: () => void): () => void {
    expiredListeners.add(listener)
    return () => {
      expiredListeners.delete(listener)
    }
  },
}

// Logout en otra pestaña con «Recordar sesión»: esta pestaña también cierra la sesión.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === REFRESH_TOKEN_KEY && event.newValue === null && safeGet(sessionStorage) === null) {
      accessToken = null
      accessExpiresAt = 0
      expiredListeners.forEach((listener) => listener())
    }
  })
}
