'use client'

import { motion } from 'framer-motion'
import {
  FADE_UP_ANIMATE,
  FADE_UP_INITIAL,
  FADE_UP_VIEWPORT,
} from './constants'
import type { FadeUpProps } from './types'
import { getTransition } from './utils'

/** * FadeUp component applies a fade-up animation to its children when they enter the viewport.
 * @param {FadeUpProps} props - Props for the FadeUp component.
 * @returns {JSX.Element} The rendered FadeUp component.
 * @property {React.ReactNode} props.children - The content to be animated.
 * @property {number} [props.delay=0] - Optional delay before the animation starts, in seconds.
 * @property {string} [props.className] - Optional additional CSS classes for styling.
 */
export function FadeUp({ children, delay = 0, className }: FadeUpProps) {
  return (
    <motion.div
      className={className}
      initial={FADE_UP_INITIAL}
      whileInView={FADE_UP_ANIMATE}
      viewport={FADE_UP_VIEWPORT}
      transition={getTransition(delay)}
    >
      {children}
    </motion.div>
  )
}