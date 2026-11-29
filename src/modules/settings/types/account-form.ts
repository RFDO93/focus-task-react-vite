export interface ProfileFormValues {
  name: string
  /** URL `http(s)` o cadena vacía (sin avatar). */
  avatarUrl: string
}

export interface ChangePasswordFormValues {
  currentPassword: string
  password: string
  confirmPassword: string
}
