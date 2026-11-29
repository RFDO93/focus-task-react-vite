export interface ComponentSessionLoaderProps {
  /** Error al recuperar la sesión; sin él se muestra solo el indicador de carga. */
  error?: string | null
  onRetry?: () => void
  onSignOut?: () => void
}
