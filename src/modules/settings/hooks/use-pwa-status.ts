import { useEffect, useState } from 'react'
import { useInstallPrompt } from '@core/hooks/use-install-prompt'
import { promptInstall } from '@core/lib'
import { getErrorMessage } from '@core/utils'
import type { StorageUsage } from '@modules/settings/types'
import { useToast } from '@shared/hooks'

/** Instalación, almacenamiento usado y comprobación de actualizaciones del service worker. */
export function usePwaStatus() {
  const toast = useToast()
  const { canInstall, isInstalled } = useInstallPrompt()
  const [storage, setStorage] = useState<StorageUsage>({ usage: null, quota: null })
  const [isChecking, setIsChecking] = useState(false)

  useEffect(() => {
    let cancelled = false
    navigator.storage
      ?.estimate?.()
      .then(({ usage, quota }) => {
        if (!cancelled) setStorage({ usage: usage ?? null, quota: quota ?? null })
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  const onInstall = () => {
    promptInstall()
      .then((accepted) => accepted && toast({ message: 'FocusTask se ha instalado', tone: 'success' }))
      .catch((reason: unknown) => toast({ message: getErrorMessage(reason), tone: 'error' }))
  }

  const onCheckUpdates = async () => {
    setIsChecking(true)
    try {
      const registration = await navigator.serviceWorker?.getRegistration()
      if (!registration) {
        toast({ message: 'El modo offline no está activo en este entorno (solo en la versión compilada)', icon: 'info' })
        return
      }
      await registration.update()
      if (registration.installing || registration.waiting) {
        toast({ message: 'Descargando la nueva versión… te avisaremos al terminar', icon: 'downloading' })
      } else {
        toast({ message: 'Estás usando la última versión', icon: 'verified' })
      }
    } catch (reason) {
      toast({ message: getErrorMessage(reason), tone: 'error' })
    } finally {
      setIsChecking(false)
    }
  }

  return { canInstall, isInstalled, storage, isChecking, onInstall, onCheckUpdates: () => void onCheckUpdates() }
}
