import { LIST_KEYBOARD_SHORTCUT } from '@modules/settings/constants'
import type { SettingsShortcutsDialogProps } from '@modules/settings/types'
import { ComponentDialog, ComponentKbd } from '@shared/components'

export function SettingsShortcutsDialog({ open, onClose }: SettingsShortcutsDialogProps) {
  return (
    <ComponentDialog open={open} onClose={onClose} icon="keyboard" title="Atajos de teclado" description="Funcionan en cualquier pantalla salvo al escribir.">
      <dl className="flex flex-col gap-2">
        {LIST_KEYBOARD_SHORTCUT.map((shortcut) => (
          <div key={shortcut.label} className="flex items-center justify-between gap-4 rounded-lg bg-surface-muted px-3 py-2 text-body-md">
            <dt className="text-fg">{shortcut.label}</dt>
            <dd className="shrink-0">
              <ComponentKbd>{shortcut.keys}</ComponentKbd>
            </dd>
          </div>
        ))}
      </dl>
    </ComponentDialog>
  )
}
