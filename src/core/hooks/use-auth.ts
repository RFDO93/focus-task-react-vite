import { useContext } from 'react'
import { AuthContext } from '@core/context/context-auth'
import type { AuthContextValue } from '@core/types'

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>')
  return ctx
}
