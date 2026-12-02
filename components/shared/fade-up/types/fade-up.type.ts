import type { ReactNode } from 'react'

/** * FadeUpProps interface defines the properties for the FadeUp component.
 * @property {ReactNode} children - The content to be wrapped by the FadeUp component.
 * @property {number} [delay] - Optional delay in milliseconds before the fade-up animation starts.
 * @property {string} [className] - Optional additional CSS class names to apply to the component.
 */
export interface FadeUpProps {
  children: ReactNode
  delay?: number
  className?: string
}