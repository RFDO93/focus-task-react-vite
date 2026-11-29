import { ComponentButton, ComponentFab, ComponentIcon, ComponentIconButton } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseButtons() {
  return (
    <ShowcaseSection title="Botones">
      <div className="flex flex-wrap items-center gap-3">
        <ComponentButton leftIcon={<ComponentIcon name="add" />}>Nueva tarea</ComponentButton>
        <ComponentButton variant="secondary">Cancelar</ComponentButton>
        <ComponentButton variant="ghost">Ghost</ComponentButton>
        <ComponentButton variant="danger" leftIcon={<ComponentIcon name="delete_forever" />}>
          Eliminar
        </ComponentButton>
        <ComponentButton loading>Guardando</ComponentButton>
        <ComponentButton disabled>Deshabilitado</ComponentButton>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <ComponentButton size="sm">Pequeño</ComponentButton>
        <ComponentButton size="md">Mediano</ComponentButton>
        <ComponentButton size="lg">Grande</ComponentButton>
        <ComponentIconButton aria-label="Más opciones" icon={<ComponentIcon name="more_horiz" />} />
        <ComponentIconButton aria-label="Buscar" variant="secondary" icon={<ComponentIcon name="search" />} />
        <ComponentIconButton aria-label="Añadir" variant="primary" round icon={<ComponentIcon name="add" />} />
        <ComponentFab fixed={false} icon={<ComponentIcon name="add" />} aria-label="Añadir tarea" />
        <ComponentFab fixed={false} icon={<ComponentIcon name="add" />} label="Nueva Tarea" />
      </div>
    </ShowcaseSection>
  )
}
