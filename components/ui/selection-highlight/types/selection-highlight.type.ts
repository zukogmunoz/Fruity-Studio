import type { ReactNode } from 'react'

/**
 * SelectionHighlightProps interface defines the props for the SelectionHighlight component.
 * @property {ReactNode} children - The content wrapped by the highlight effect.
 * @property {string} [className] - Class name(s) applied to the highlight wrapper.
 * @property {number} [delay] - Delay in seconds before the highlight animation starts.
 * @property {number} [duration] - Duration in seconds of the highlight animation.
 */
export interface SelectionHighlightProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
}