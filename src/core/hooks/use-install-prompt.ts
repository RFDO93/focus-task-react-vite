import { useSyncExternalStore } from 'react'
import { installPromptStore } from '@core/lib'
import type { InstallPromptState } from '@core/types'

export function useInstallPrompt(): InstallPromptState {
  return useSyncExternalStore(installPromptStore.subscribe, installPromptStore.getState)
}
