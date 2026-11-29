import { ComponentIcon } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseIcons() {
  return (
    <ShowcaseSection title="Iconos (Material Symbols)">
      <div className="flex flex-wrap items-center gap-4 text-muted">
        <ComponentIcon name="wb_sunny" size="lg" />
        <ComponentIcon name="check_circle" size="lg" />
        <ComponentIcon name="category" size="lg" />
        <ComponentIcon name="settings" size="lg" />
        <ComponentIcon name="flag" size="lg" filled className="text-priority-high" />
        <ComponentIcon name="local_fire_department" size="lg" filled className="text-priority-medium" />
        <ComponentIcon name="cloud_done" size="lg" className="text-success" />
      </div>
    </ShowcaseSection>
  )
}
