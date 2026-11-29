export interface ServiceWorkerState {
  /** Hay un service worker controlando la página: la app funciona sin conexión. */
  offlineReady: boolean
  /** Hay una versión nueva instalada esperando a activarse. */
  needRefresh: boolean
  /** Se acaba de instalar por primera vez (para avisar una sola vez). */
  justInstalled: boolean
}
