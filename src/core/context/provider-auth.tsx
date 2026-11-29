import { useMemo } from 'react'
import { useAuthState } from '@core/hooks/use-auth-state'
import type { AuthContextValue, AuthProviderProps } from '@core/types'
import { AuthContext } from './context-auth'

export function AuthProvider({ children }: AuthProviderProps) {
  const { status, user, bootError, retry, login, register, logout, updateProfile, changePassword } = useAuthState()

  const value = useMemo<AuthContextValue>(
    () => ({ status, user, bootError, retry, login, register, logout, updateProfile, changePassword }),
    [status, user, bootError, retry, login, register, logout, updateProfile, changePassword],
  )

  return <AuthContext value={value}>{children}</AuthContext>
}
