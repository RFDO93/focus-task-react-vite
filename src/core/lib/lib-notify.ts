/** Muestra una notificación del sistema. Usa el service worker si existe (obligatorio en Android). */
export async function notify(title: string, options: NotificationOptions & { data?: { url?: string } }): Promise<boolean> {
  if (!('Notification' in window) || Notification.permission !== 'granted') return false
  const registration = await navigator.serviceWorker?.getRegistration()
  if (registration) {
    await registration.showNotification(title, options)
    return true
  }
  const notification = new Notification(title, options)
  notification.onclick = () => {
    window.focus()
    if (options.data?.url) window.location.assign(options.data.url)
  }
  return true
}
