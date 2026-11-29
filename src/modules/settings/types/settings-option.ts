export interface SettingsOptionMeta {
  label: string
  description: string
}

export interface KeyboardShortcut {
  label: string
  keys: string
}

export interface StorageUsage {
  /** Bytes en uso, o null si el navegador no lo expone. */
  usage: number | null
  quota: number | null
}
