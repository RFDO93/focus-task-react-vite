import { CategoryPill } from '@modules/categories/components'
import { LIST_SHOWCASE_CATEGORY } from '@modules/showcase/constants'
import { PriorityIndicator } from '@modules/tasks/components'
import { LIST_PRIORITY } from '@modules/tasks/constants'
import { ComponentBadge } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseBadges() {
  return (
    <ShowcaseSection title="Badges y prioridad">
      <div className="flex flex-wrap items-center gap-2">
        {LIST_SHOWCASE_CATEGORY.map((category) => (
          <CategoryPill key={category.id} category={category} />
        ))}
        <CategoryPill category={null} />
        <ComponentBadge tone="primary">Hoy</ComponentBadge>
        <ComponentBadge tone="success">Completada</ComponentBadge>
        <ComponentBadge tone="warning">Pendiente</ComponentBadge>
        <ComponentBadge>Neutral</ComponentBadge>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {LIST_PRIORITY.map((priority) => (
          <PriorityIndicator key={priority} priority={priority} />
        ))}
        {LIST_PRIORITY.map((priority) => (
          <PriorityIndicator key={`badge-${priority}`} priority={priority} appearance="badge" />
        ))}
      </div>
    </ShowcaseSection>
  )
}
