import type { ReactNode } from 'react'

export type ToastTone = 'default' | 'success' | 'error'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastOptions {
  message: string
  /** Icono de Material Symbols. Por defecto depende del tono. */
  icon?: string
  tone?: ToastTone
  /** ms; 0 = no se cierra solo. */
  duration?: number
  action?: ToastAction
}

export interface ToastItem extends ToastOptions {
  id: number
}

export type ShowToast = (options: ToastOptions | string) => void

export interface ComponentToastProps {
  toast: ToastItem
  onDismiss: (id: number) => void
}

export interface ToastProviderProps {
  children: ReactNode
}
