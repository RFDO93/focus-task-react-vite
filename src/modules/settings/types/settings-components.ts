import type { ChangeEvent, ReactNode } from 'react'
import type { AccentColor, LocalBackupSnapshot, ThemeMode, User } from '@core/types'
import type { FormSubmitState } from '@shared/types'
import type { ChangePasswordFormValues, ProfileFormValues } from './account-form'
import type { StorageUsage } from './settings-option'

export interface SettingsSectionProps {
  /** `id` del bloque, para enlazarlo con `#id` (p. ej. `/ajustes#cuenta`). */
  id?: string
  icon: string
  title: string
  description: string
  aside?: ReactNode
  children: ReactNode
}

export interface SettingsHeaderProps {
  online: boolean
  engineLabel: string
}

export interface SettingsThemePickerProps {
  value: ThemeMode
  onValueChange: (theme: ThemeMode) => void
}

export interface SettingsThemePreviewProps {
  theme: ThemeMode
}

export interface SettingsAccentPickerProps {
  value: AccentColor
  onValueChange: (accent: AccentColor) => void
}

export interface SettingsToggleRowProps {
  icon: string
  label: string
  description: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  /** Fondo más compacto para la columna lateral. */
  compact?: boolean
}

export interface SettingsActionCardProps {
  icon: string
  iconClassName: string
  title: string
  description: string
  children: ReactNode
}

export interface SettingsDataSectionProps {
  autoClean: boolean
  onAutoCleanChange: (enabled: boolean) => void
  busyAction: SettingsDataAction | null
  localSnapshot: LocalBackupSnapshot | null
  now: Date
  onExportJson: () => void
  onExportCsv: () => void
  onImportFile: (event: ChangeEvent<HTMLInputElement>) => void
  onSaveLocal: () => void
  onRestoreLocal: () => void
  onResetClick: () => void
}

export type SettingsDataAction = 'export-json' | 'export-csv' | 'import' | 'save-local' | 'restore-local' | 'reset'

export interface SettingsResetDialogProps {
  open: boolean
  isResetting: boolean
  onCancel: () => void
  onConfirm: () => void
}

export interface SettingsPwaSectionProps {
  isInstalled: boolean
  canInstall: boolean
  storage: StorageUsage
  isChecking: boolean
  notifications: boolean
  sound: boolean
  haptics: boolean
  onInstall: () => void
  onCheckUpdates: () => void
  onNotificationsChange: (enabled: boolean) => void
  onSoundChange: (enabled: boolean) => void
  onHapticsChange: (enabled: boolean) => void
}

export interface SettingsAboutSectionProps {
  version: string
  engineLabel: string
  onOpenShortcuts: () => void
}

export interface SettingsShortcutsDialogProps {
  open: boolean
  onClose: () => void
}

export interface SettingsAccountSectionProps {
  user: User
  memberSince: string
  profile: FormSubmitState<ProfileFormValues>
  isProfileDirty: boolean
  isSigningOut: boolean
  onChangePasswordClick: () => void
  onSignOut: () => void
}

export interface SettingsChangePasswordDialogProps {
  open: boolean
  form: FormSubmitState<ChangePasswordFormValues>
  onClose: () => void
}

export interface SettingsFormErrorProps {
  message: string | null
}
