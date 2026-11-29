import type { BeforeInstallPromptEvent, InstallPromptState } from '@core/types'
import { createStore } from './lib-create-store'

let deferredPrompt: BeforeInstallPromptEvent | null = null

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

/** Estado de instalación de la PWA. El evento llega una sola vez y pronto, por eso se escucha al arrancar. */
export const installPromptStore = createStore<InstallPromptState>({ canInstall: false, isInstalled: false })

export function listenInstallPrompt() {
  installPromptStore.setState(() => ({ canInstall: false, isInstalled: isStandalone() }))

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault()
    deferredPrompt = event as BeforeInstallPromptEvent
    installPromptStore.setState((state) => ({ ...state, canInstall: true }))
  })

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null
    installPromptStore.setState(() => ({ canInstall: false, isInstalled: true }))
  })
}

/** Muestra el diálogo nativo de instalación. Devuelve true si el usuario aceptó. */
export async function promptInstall(): Promise<boolean> {
  if (!deferredPrompt) return false
  await deferredPrompt.prompt()
  const { outcome } = await deferredPrompt.userChoice
  deferredPrompt = null
  installPromptStore.setState((state) => ({ ...state, canInstall: false }))
  return outcome === 'accepted'
}
