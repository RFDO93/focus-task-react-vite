/** Ruta interna a la que volver tras iniciar sesión, leída del `state` de la navegación (o `null`). */
export function getRedirectFrom(state: unknown): string | null {
  if (typeof state !== 'object' || state === null || !('from' in state)) return null
  const { from } = state
  // Solo rutas de la propia app (evita `//otro-dominio`).
  return typeof from === 'string' && from.startsWith('/') && !from.startsWith('//') ? from : null
}
