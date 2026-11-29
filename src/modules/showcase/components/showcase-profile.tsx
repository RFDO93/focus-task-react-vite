import { LIST_SHORTCUT } from '@modules/showcase/constants'
import { ComponentAvatar, ComponentCard, ComponentKbd } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseProfile() {
  return (
    <ShowcaseSection title="Perfil y atajos">
      <div className="flex flex-wrap items-center gap-3">
        <ComponentAvatar name="Mi Espacio" size="sm" ring />
        <ComponentAvatar name="Alex Lindqvist" size="md" />
        <ComponentAvatar name="Alex Lindqvist" size="lg" />
      </div>
      <ComponentCard className="flex flex-col gap-3">
        {LIST_SHORTCUT.map((shortcut) => (
          <div key={shortcut.label} className="flex items-center justify-between text-body-md text-muted">
            <span>{shortcut.label}</span>
            <span className="flex gap-1">
              {shortcut.keys.map((key) => (
                <ComponentKbd key={key}>{key}</ComponentKbd>
              ))}
            </span>
          </div>
        ))}
      </ComponentCard>
    </ShowcaseSection>
  )
}
