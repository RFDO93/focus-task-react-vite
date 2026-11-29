import {
  ComponentBadge,
  ComponentCard,
  ComponentIcon,
  ComponentProgressBar,
  ComponentProgressRing,
} from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseProgress() {
  return (
    <ShowcaseSection title="Progreso">
      <ComponentCard radius="lg" className="flex flex-col items-center gap-6 sm:flex-row">
        <ComponentProgressRing value={5} max={8} size={112} caption="avance" aria-label="Progreso de hoy" />
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <ComponentBadge tone="warning">🔥 6 días en racha</ComponentBadge>
            <ComponentBadge tone="success">
              <ComponentIcon name="trending_up" size="xs" /> +14% vs ayer
            </ComponentBadge>
          </div>
          <h3 className="text-headline-md text-fg">5 de 8 tareas logradas</h3>
          <p className="text-body-md text-muted italic">
            “La simplicidad no es la falta de desorden, sino la presencia de propósito.”
          </p>
        </div>
        <ComponentProgressRing value={68} size={48} strokeWidth={5} aria-label="Semana productiva" />
      </ComponentCard>
      <ComponentCard>
        <ComponentProgressBar value={3} max={5} label="Checklist de subtareas" showValue />
      </ComponentCard>
    </ShowcaseSection>
  )
}
