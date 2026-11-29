import { createContext } from 'react'
import type { ShowToast } from '@shared/types'

export const ToastContext = createContext<ShowToast | null>(null)
