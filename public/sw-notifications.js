// Cargado por el service worker generado (workbox importScripts).
// Al pulsar una notificación de recordatorio, enfoca la app y abre la tarea.
self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = (event.notification.data && event.notification.data.url) || '/'
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          return client.navigate(url).then((navigated) => (navigated || client).focus())
        }
      }
      return self.clients.openWindow(url)
    }),
  )
})
