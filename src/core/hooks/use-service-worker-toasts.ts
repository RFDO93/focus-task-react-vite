import { useEffect } from 'react'
import { acknowledgeServiceWorkerInstall, applyServiceWorkerUpdate } from '@core/lib'
import { useToast } from '@shared/hooks'
import { useServiceWorker } from './use-service-worker'

/** Avisa de que la app ya funciona sin conexión y de que hay una versión nueva. */
export function useServiceWorkerToasts() {
  const toast = useToast()
  const { needRefresh, justInstalled } = useServiceWorker()

  useEffect(() => {
    if (!justInstalled) return
    toast({ message: 'FocusTask ya funciona sin conexión', icon: 'offline_pin', tone: 'success' })
    acknowledgeServiceWorkerInstall()
  }, [justInstalled, toast])

  useEffect(() => {
    if (!needRefresh) return
    toast({
      message: 'Hay una nueva versión de FocusTask',
      icon: 'system_update',
      duration: 0,
      action: { label: 'Actualizar', onClick: () => void applyServiceWorkerUpdate() },
    })
  }, [needRefresh, toast])
}
