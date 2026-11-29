import { useState } from 'react'
import { forgotPassword } from '@core/services'
import { validateEmail } from '@modules/auth/utils'
import { useFormSubmit } from '@shared/hooks'

/** Pide el email de recuperación. El backend responde 204 siempre (no revela si la cuenta existe). */
export function useForgotPasswordPage() {
  const [sentTo, setSentTo] = useState<string | null>(null)
  const form = useFormSubmit({
    initialValues: { email: '' },
    validate: ({ email }) => ({ email: validateEmail(email) }),
    submit: async ({ email }) => {
      const value = email.trim()
      await forgotPassword({ email: value })
      setSentTo(value)
    },
  })

  return { ...form, sentTo, onSendAgain: () => setSentTo(null) }
}
