import { useContext } from 'react'
import { ToastContext } from '@shared/context/context-toast'
import type { ShowToast } from '@shared/types'

export function useToast(): ShowToast {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast debe usarse dentro de <ToastProvider>')
  return ctx
}
