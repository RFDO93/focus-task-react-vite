import { LIST_HOME_SHORTCUT } from '@modules/home/constants'
import { ComponentCard, ComponentIcon, ComponentKbd } from '@shared/components'

export function HomeShortcutsCard() {
  return (
    <ComponentCard className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-1.5 text-label-lg text-fg">
          <ComponentIcon name="keyboard" size="sm" className="text-subtle" /> Atajos Clave
        </h2>
        <span className="text-label-sm text-subtle">Rápido</span>
      </div>
      <dl className="flex flex-col gap-2 pt-1">
        {LIST_HOME_SHORTCUT.map((shortcut) => (
          <div key={shortcut.label} className="flex items-center justify-between text-body-sm text-muted">
            <dt>{shortcut.label}</dt>
            <dd>
              <ComponentKbd>{shortcut.keys}</ComponentKbd>
            </dd>
          </div>
        ))}
      </dl>
    </ComponentCard>
  )
}
