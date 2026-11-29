import { CategoryBadge, PriorityIndicator } from '@modules/tasks/components'
import { LIST_CATEGORY, LIST_PRIORITY } from '@modules/tasks/constants'
import { ComponentBadge } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseBadges() {
  return (
    <ShowcaseSection title="Badges y prioridad">
      <div className="flex flex-wrap items-center gap-2">
        {LIST_CATEGORY.map((category) => (
          <CategoryBadge key={category} category={category} />
        ))}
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
