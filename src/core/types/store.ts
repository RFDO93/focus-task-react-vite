export interface Store<T> {
  getState: () => T
  setState: (updater: (previous: T) => T) => void
  subscribe: (listener: () => void) => () => void
}
