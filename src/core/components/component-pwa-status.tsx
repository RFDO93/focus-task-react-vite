import { useOnlineStatus } from '@core/hooks/use-online-status'
import { useServiceWorker } from '@core/hooks/use-service-worker'
import { cn } from '@core/utils'
import { ComponentIcon } from '@shared/components'

/** Estado de conexión y caché offline. Los datos son locales, así que la app funciona sin red. */
export function ComponentPwaStatus() {
  const online = useOnlineStatus()
  const { offlineReady } = useServiceWorker()
  const label = online
    ? offlineReady
      ? 'PWA Conectada (Offline OK)'
      : 'Conectada · datos locales'
    : offlineReady
      ? 'Sin conexión · modo offline'
      : 'Sin conexión'

  return (
    <div className="flex items-center justify-between rounded-xl bg-surface p-2 dark:border dark:border-border dark:bg-surface-muted" role="status">
      <span className="flex items-center gap-1.5 text-label-sm text-muted">
        <span className={cn('size-2.5 rounded-full', online ? 'bg-success' : 'bg-priority-medium')} />
        {label}
      </span>
      <ComponentIcon name={online ? 'cloud_done' : 'cloud_off'} size="sm" className="text-muted" />
    </div>
  )
}
