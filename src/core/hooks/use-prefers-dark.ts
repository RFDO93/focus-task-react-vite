import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-color-scheme: dark)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/** Preferencia de color del sistema, actualizada en vivo. */
export function usePrefersDark(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot)
}
