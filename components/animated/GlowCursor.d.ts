import type { ComponentPropsWithoutRef, CSSProperties, ReactElement, ReactNode } from 'react'

export type GlowCursorQuality = 'low' | 'medium' | 'high'
export type GlowCursorTheme = 'dark' | 'light'

export interface GlowCursorProps extends ComponentPropsWithoutRef<'div'> {
  color?: string
  secondaryColor?: string
  intensity?: number
  trailWidth?: number
  linger?: number
  glow?: number
  hotspot?: number
  followSpeed?: number
  grain?: number
  clickBurst?: boolean
  quality?: GlowCursorQuality
  theme?: GlowCursorTheme
  blendMode?: CSSProperties['mixBlendMode']
  maxDevicePixelRatio?: number
  enabled?: boolean
  children?: ReactNode
}

declare const GlowCursor: (props: GlowCursorProps) => ReactElement | null

export default GlowCursor
