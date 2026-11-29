import { useState } from 'react'
import { useAuth } from '@core/hooks/use-auth'
import type { ChangePasswordFormValues } from '@modules/settings/types'
import { validateChangePasswordForm } from '@modules/settings/utils'
import { useFormSubmit, useToast } from '@shared/hooks'

/** Diálogo «Cambiar contraseña». El servidor cierra las demás sesiones y devuelve una nueva para este dispositivo. */
export function useChangePasswordDialog() {
  const { changePassword } = useAuth()
  const toast = useToast()
  const [open, setOpen] = useState(false)

  const form = useFormSubmit<ChangePasswordFormValues>({
    initialValues: { currentPassword: '', password: '', confirmPassword: '' },
    validate: validateChangePasswordForm,
    submit: async ({ currentPassword, password }) => {
      await changePassword({ currentPassword, newPassword: password })
      setOpen(false)
      form.reset()
      toast({ message: 'Contraseña actualizada. Se cerraron tus otras sesiones.', tone: 'success', icon: 'lock_reset' })
    },
  })

  return {
    open,
    form,
    onOpen: () => setOpen(true),
    onClose: () => {
      if (form.isSubmitting) return
      setOpen(false)
      form.reset()
    },
  }
}
