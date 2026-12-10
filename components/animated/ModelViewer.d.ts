import type { CSSProperties, ReactElement, Ref } from 'react'

export type ModelViewerIntro = 'rise' | 'spin' | 'none'

export interface ModelViewerHandle {
  capture: (type?: string) => string | null
}

export interface ModelViewerProps {
  url: string
  width?: number | string
  height?: number | string
  environment?: string
  environmentIntensity?: number
  exposure?: number
  autoRotate?: boolean
  autoRotateSpeed?: number
  autoRotateDelay?: number
  dragRotate?: boolean
  turntable?: boolean
  zoom?: boolean
  minZoom?: number
  maxZoom?: number
  hoverTilt?: number
  float?: number
  shadow?: boolean
  shadowOpacity?: number
  intro?: ModelViewerIntro
  startAngle?: number
  tilt?: number
  offsetX?: number
  offsetY?: number
  fit?: number
  resetOnDoubleClick?: boolean
  className?: string
  style?: CSSProperties
  onModelLoaded?: () => void
  ref?: Ref<ModelViewerHandle>
}

declare const ModelViewer: (props: ModelViewerProps) => ReactElement | null

export default ModelViewer
