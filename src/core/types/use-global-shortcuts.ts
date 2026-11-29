export interface GlobalShortcutHandlers {
  /** `N` */
  onNewTask: () => void
  /** `⌘K` / `Ctrl+K` */
  onSearch: () => void
  /** `Z` */
  onToggleZen: () => void
}
