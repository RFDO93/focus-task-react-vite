/** Contexto que el layout pasa a las páginas con `useOutletContext`. */
export interface LayoutOutletContext {
  zenMode: boolean
  toggleZen: () => void
}
