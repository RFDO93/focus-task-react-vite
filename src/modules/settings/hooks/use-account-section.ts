import { useState } from 'react'
import { useAuth } from '@core/hooks/use-auth'
import type { ProfileFormValues } from '@modules/settings/types'
import { formatMemberSince, validateProfileForm } from '@modules/settings/utils'
import { useFormSubmit, useToast } from '@shared/hooks'

/** Sección «Cuenta»: perfil (`PATCH /auth/me`) y cierre de sesión. */
export function useAccountSection() {
  const { user, updateProfile, logout } = useAuth()
  const toast = useToast()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const savedName = user?.name ?? ''
  const savedAvatarUrl = user?.avatarUrl ?? ''

  const profile = useFormSubmit<ProfileFormValues>({
    initialValues: { name: savedName, avatarUrl: savedAvatarUrl },
    validate: validateProfileForm,
    submit: async ({ name, avatarUrl }) => {
      await updateProfile({ name: name.trim(), avatarUrl: avatarUrl.trim() || null })
      toast({ message: 'Perfil actualizado', tone: 'success', icon: 'person' })
    },
  })

  const isProfileDirty =
    profile.values.name.trim() !== savedName || profile.values.avatarUrl.trim() !== savedAvatarUrl

  const onSignOut = () => {
    setIsSigningOut(true)
    // Al cerrar la sesión, `RoutePrivate` lleva al login.
    void logout()
  }

  return {
    user,
    memberSince: user ? formatMemberSince(user.createdAt) : '',
    profile,
    isProfileDirty,
    isSigningOut,
    onSignOut,
  }
}
