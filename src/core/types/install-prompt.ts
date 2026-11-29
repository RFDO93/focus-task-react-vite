/** Evento `beforeinstallprompt` (no está en los tipos estándar del DOM). */
export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export interface InstallPromptState {
  /** El navegador ofrece instalar la app. */
  canInstall: boolean
  /** La app se está ejecutando instalada (standalone). */
  isInstalled: boolean
}
