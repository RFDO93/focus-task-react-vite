import type { SettingsResetDialogProps } from '@modules/settings/types'
import { ComponentButton, ComponentDialog } from '@shared/components'

export function SettingsResetDialog({ open, isResetting, onCancel, onConfirm }: SettingsResetDialogProps) {
  return (
    <ComponentDialog
      open={open}
      onClose={onCancel}
      icon="delete_forever"
      title="¿Restablecer los datos de tu cuenta?"
      footer={
        <>
          <ComponentButton variant="ghost" onClick={onCancel} disabled={isResetting}>
            Cancelar
          </ComponentButton>
          <ComponentButton variant="danger" onClick={onConfirm} loading={isResetting}>
            Sí, borrar todo
          </ComponentButton>
        </>
      }
    >
      <p className="text-body-md text-muted">
        Se eliminarán todas las tareas de tu cuenta y se restablecerá la configuración por defecto. Esta operación no se puede
        deshacer. La copia local (si la guardaste) se conserva y podrás restaurarla después.
      </p>
    </ComponentDialog>
  )
}
