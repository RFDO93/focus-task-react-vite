import { createContext } from 'react'
import type { AuthContextValue } from '@core/types'

export const AuthContext = createContext<AuthContextValue | null>(null)
