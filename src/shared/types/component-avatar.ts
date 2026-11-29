export type ComponentAvatarSize = 'sm' | 'md' | 'lg'

export interface ComponentAvatarProps {
  name: string
  src?: string
  size?: ComponentAvatarSize
  ring?: boolean
  className?: string
}
