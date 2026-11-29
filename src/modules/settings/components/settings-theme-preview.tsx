import type { SettingsThemePreviewProps } from '@modules/settings/types'

/** Miniatura de la interfaz en claro / oscuro (colores fijos, independientes del tema activo). */
function Mini({ dark }: { dark: boolean }) {
  const shell = dark ? 'bg-[#0f172a]' : 'bg-[#f1f5f9]'
  const card = dark ? 'bg-[#1e293b]' : 'bg-white shadow-sm'
  const line = dark ? 'bg-[#94a3b8]/40' : 'bg-[#64748b]/30'
  return (
    <div className={`flex h-full flex-1 flex-col gap-1.5 p-2 ${shell}`}>
      <div className="flex items-center justify-between">
        <div className="h-2 w-10 rounded bg-primary/50" />
        <div className={`h-2 w-4 rounded-full ${line}`} />
      </div>
      <div className={`flex items-center gap-1.5 rounded p-1.5 ${card}`}>
        <div className="size-2.5 rounded-sm bg-primary" />
        <div className={`h-1.5 w-14 rounded ${line}`} />
      </div>
      <div className={`flex items-center gap-1.5 rounded p-1.5 ${card}`}>
        <div className={`size-2.5 rounded-sm ${line}`} />
        <div className={`h-1.5 w-16 rounded ${line}`} />
      </div>
    </div>
  )
}

export function SettingsThemePreview({ theme }: SettingsThemePreviewProps) {
  return (
    <div aria-hidden className="mb-2 flex h-24 w-full overflow-hidden rounded-lg transition-transform group-hover:scale-[1.02]">
      {theme !== 'dark' && <Mini dark={false} />}
      {theme !== 'light' && <Mini dark />}
    </div>
  )
}
