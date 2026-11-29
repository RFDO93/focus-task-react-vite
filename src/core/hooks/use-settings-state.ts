import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { DEFAULT_SETTINGS } from '@core/constants'
import { themeStorage } from '@core/lib'
import { getSettings, updateSettings } from '@core/services'
import type { Settings, SettingsState, UpdateSettingsRequest } from '@core/types'
import { getErrorMessage } from '@core/utils'
import { useAuth } from './use-auth'

/** Mientras llega la API se parte de la copia local del tema, para no saltar al tema por defecto. */
function fallbackState(userId: string | null): SettingsState {
  return { userId, settings: { ...DEFAULT_SETTINGS, ...themeStorage.read() }, status: 'loading', error: null }
}

/**
 * Carga y guarda las preferencias del usuario autenticado. Lo usa solo `SettingsProvider`; el resto
 * de la app usa `useSettings`. Sin sesión se usan los valores por defecto y el tema guardado localmente.
 */
export function useSettingsState() {
  const { status: authStatus, user } = useAuth()
  const userId = authStatus === 'authenticated' && user ? user.id : null
  const [state, setState] = useState<SettingsState>(() => fallbackState(userId))
  // Si cambia el usuario, los ajustes guardados son de otra cuenta: se ignoran hasta que lleguen los nuevos.
  const fallback = useMemo(() => fallbackState(userId), [userId])
  const current = state.userId === userId ? state : fallback
  const latest = useRef(current.settings)

  useEffect(() => {
    latest.current = current.settings
  }, [current.settings])

  const load = useCallback(async (forUser: string) => {
    try {
      const loaded = await getSettings()
      setState({ userId: forUser, settings: loaded, status: 'ready', error: null })
    } catch (reason) {
      setState((prev) => ({
        ...(prev.userId === forUser ? prev : fallbackState(forUser)),
        status: 'error',
        error: getErrorMessage(reason),
      }))
    }
  }, [])

  /** Vuelve a pedir los ajustes (p. ej. tras importar o restablecer los datos). */
  const reload = useCallback(async () => {
    if (userId) await load(userId)
  }, [load, userId])

  useEffect(() => {
    if (!userId) return
    let cancelled = false
    getSettings()
      .then((loaded) => {
        if (!cancelled) setState({ userId, settings: loaded, status: 'ready', error: null })
      })
      .catch((reason: unknown) => {
        if (!cancelled) setState({ ...fallbackState(userId), status: 'error', error: getErrorMessage(reason) })
      })
    return () => {
      cancelled = true
    }
  }, [userId])

  const update = useCallback(
    async (changes: UpdateSettingsRequest) => {
      const previous = latest.current
      const patch = (updater: (settings: Settings) => Settings) =>
        setState((prev) => (prev.userId === userId ? { ...prev, settings: updater(prev.settings) } : prev))

      patch((settings) => ({ ...settings, ...changes }))
      try {
        const saved = await updateSettings(changes)
        patch(() => saved)
      } catch (reason) {
        // Revierte solo las claves de este cambio, sin pisar otros cambios hechos mientras tanto.
        const reverted: Partial<Settings> = {}
        for (const key of Object.keys(changes) as (keyof Settings)[]) {
          Object.assign(reverted, { [key]: previous[key] })
        }
        patch((settings) => ({ ...settings, ...reverted }))
        throw reason
      }
    },
    [userId],
  )

  return { settings: current.settings, status: current.status, error: current.error, update, reload }
}
