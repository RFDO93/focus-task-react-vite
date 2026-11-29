import { useShowcaseDialogs } from '@modules/showcase/hooks'
import { PrioritySelector } from '@modules/tasks/components'
import { ComponentButton, ComponentDialog, ComponentIcon, ComponentInput } from '@shared/components'
import { ShowcaseSection } from './showcase-section'

export function ShowcaseDialogs() {
  const dialogs = useShowcaseDialogs()

  return (
    <ShowcaseSection title="Diálogos y avisos">
      <div className="flex flex-wrap gap-3">
        <ComponentButton variant="secondary" onClick={dialogs.openModal}>
          Abrir modal
        </ComponentButton>
        <ComponentButton variant="secondary" onClick={dialogs.openSheet}>
          Abrir hoja / panel
        </ComponentButton>
        <ComponentButton variant="secondary" onClick={dialogs.showSuccessToast}>
          Toast éxito
        </ComponentButton>
        <ComponentButton variant="secondary" onClick={dialogs.showUndoToast}>
          Toast con acción
        </ComponentButton>
      </div>

      <ComponentDialog
        open={dialogs.isModalOpen}
        onClose={dialogs.closeModal}
        title="¿Restablecer toda la aplicación?"
        description="Esta operación no se puede deshacer."
        footer={
          <>
            <ComponentButton variant="secondary" onClick={dialogs.closeModal}>
              Cancelar
            </ComponentButton>
            <ComponentButton variant="danger" onClick={dialogs.confirmReset}>
              Sí, borrar todo
            </ComponentButton>
          </>
        }
      >
        <p className="text-body-md text-muted">
          Se eliminarán todas las tareas registradas en tu navegador y se restablecerá la configuración por defecto.
        </p>
      </ComponentDialog>

      <ComponentDialog
        variant="sheet"
        open={dialogs.isSheetOpen}
        onClose={dialogs.closeSheet}
        icon="edit_calendar"
        title="Planificar Tarea"
        description="Guardado local PWA"
        footer={
          <>
            <ComponentButton variant="ghost" onClick={dialogs.closeSheet}>
              Descartar
            </ComponentButton>
            <ComponentButton
              type="submit"
              form="showcase-task-form"
              loading={dialogs.isSaving}
              leftIcon={<ComponentIcon name="check_circle" />}
            >
              Guardar Tarea
            </ComponentButton>
          </>
        }
      >
        <form
          id="showcase-task-form"
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault()
            void dialogs.saveTask()
          }}
        >
          <ComponentInput
            label="¿Qué deseas realizar?"
            placeholder="Ej: Redactar reporte de sprint…"
            value={dialogs.title}
            onChange={(e) => dialogs.setTitle(e.target.value)}
            error={dialogs.titleError}
            autoFocus
          />
          <div className="flex flex-col gap-1.5">
            <span className="text-label-lg text-fg">Nivel de prioridad</span>
            <PrioritySelector value={dialogs.priority} onValueChange={dialogs.setPriority} />
          </div>
          <ComponentInput
            label="Hora estimada (opcional)"
            type="time"
            value={dialogs.time}
            onChange={(e) => dialogs.setTime(e.target.value)}
          />
        </form>
      </ComponentDialog>
    </ShowcaseSection>
  )
}
