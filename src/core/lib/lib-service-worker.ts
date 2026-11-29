import { registerSW } from 'virtual:pwa-register'
import type { ServiceWorkerState } from '@core/types'
import { createStore } from './lib-create-store'

let updateServiceWorker: ((reloadPage?: boolean) => Promise<void>) | null = null

export const serviceWorkerStore = createStore<ServiceWorkerState>({
  offlineReady: false,
  needRefresh: false,
  justInstalled: false,
})

/** Registra el service worker generado por vite-plugin-pwa (en desarrollo no hace nada). */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return

  const markControlled = () =>
    serviceWorkerStore.setState((state) => ({ ...state, offlineReady: Boolean(navigator.serviceWorker.controller) || state.offlineReady }))
  markControlled()
  navigator.serviceWorker.addEventListener('controllerchange', markControlled)

  updateServiceWorker = registerSW({
    immediate: true,
    onNeedRefresh: () => serviceWorkerStore.setState((state) => ({ ...state, needRefresh: true })),
    onOfflineReady: () => serviceWorkerStore.setState((state) => ({ ...state, offlineReady: true, justInstalled: true })),
  })
}

/** Activa la versión en espera y recarga la página. */
export function applyServiceWorkerUpdate(): Promise<void> {
  return updateServiceWorker?.(true) ?? Promise.resolve()
}

export function acknowledgeServiceWorkerInstall() {
  serviceWorkerStore.setState((state) => ({ ...state, justInstalled: false }))
}
