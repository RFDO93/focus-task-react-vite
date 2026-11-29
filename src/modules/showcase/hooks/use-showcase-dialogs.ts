import { useState } from 'react'
import { getErrorMessage, toDateKey } from '@core/utils'
import { useTaskMutations } from '@modules/tasks/hooks'
import type { Priority } from '@modules/tasks/types'
import { useToast } from '@shared/hooks'

export function useShowcaseDialogs() {
  const toast = useToast()
  const { createTask } = useTaskMutations()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')
  const [priority, setPriority] = useState<Priority>('high')
  const [isSaving, setIsSaving] = useState(false)
  const [titleError, setTitleError] = useState<string | null>(null)

  const closeSheet = () => {
    setIsSheetOpen(false)
    setTitleError(null)
  }

  const confirmReset = () => {
    setIsModalOpen(false)
    toast({ message: 'Demo: aquí se llamaría a resetData()', tone: 'default', icon: 'delete_forever' })
  }

  const saveTask = async () => {
    if (!title.trim()) {
      setTitleError('El título es obligatorio')
      return
    }
    setIsSaving(true)
    try {
      await createTask({ title, priority, category: 'personal', dueDate: toDateKey(), dueTime: time || null })
      toast('Tarea guardada en Hoy')
      setTitle('')
      setTime('')
      closeSheet()
    } catch (error) {
      toast({ message: getErrorMessage(error), tone: 'error' })
    } finally {
      setIsSaving(false)
    }
  }

  const showSuccessToast = () => toast('Tarea actualizada en almacenamiento local')

  const showUndoToast = () =>
    toast({
      message: 'Tarea archivada',
      tone: 'default',
      icon: 'archive',
      action: { label: 'Deshacer', onClick: () => toast('Tarea restaurada') },
    })

  return {
    isModalOpen,
    openModal: () => setIsModalOpen(true),
    closeModal: () => setIsModalOpen(false),
    isSheetOpen,
    openSheet: () => setIsSheetOpen(true),
    closeSheet,
    title,
    setTitle: (value: string) => {
      setTitle(value)
      if (titleError) setTitleError(null)
    },
    titleError,
    time,
    setTime,
    priority,
    setPriority,
    isSaving,
    confirmReset,
    saveTask,
    showSuccessToast,
    showUndoToast,
  }
}
