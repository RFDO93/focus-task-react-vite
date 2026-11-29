export type ShowcaseStatusFilter = 'todas' | 'pendientes' | 'completadas'

export type ShowcaseDatePreset = 'hoy' | 'manana' | 'finde' | 'custom'

export interface ShowcaseDatePresetOption {
  value: Exclude<ShowcaseDatePreset, 'custom'>
  label: string
}

export interface ShowcaseShortcut {
  label: string
  keys: readonly string[]
}
