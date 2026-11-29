import { useSyncExternalStore } from 'react'
import { serviceWorkerStore } from '@core/lib'
import type { ServiceWorkerState } from '@core/types'

export function useServiceWorker(): ServiceWorkerState {
  return useSyncExternalStore(serviceWorkerStore.subscribe, serviceWorkerStore.getState)
}
