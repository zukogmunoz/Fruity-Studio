'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { useTextScramble } from './hooks'
import type { SelectionHighlightProps } from './types/selection-highlight.type'

/**
 * Highlights text with a primary background reveal and a text-scramble animation
 * whenever the string content changes.
 *
 * When `children` is a string, the text is rendered through `useTextScramble` so it
 * animates on change; otherwise the children are rendered as-is. The background is
 * revealed with a left-to-right clip-path wipe that respects reduced-motion preferences.
 *
 * @component
 * @param {SelectionHighlightProps} props - The component props.
 * @returns {JSX.Element} The rendered inline highlight wrapper.
 */
export function SelectionHighlight({
  children,
  className,
  delay = 0.35,
  duration = 0.65,
}: SelectionHighlightProps) {
  const reduceMotion = useReducedMotion()
  const targetText = typeof children === 'string' ? children : null
  const scrambledText = useTextScramble(targetText, reduceMotion)

  return (
    <motion.span
      initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: 'inset(0 0% 0 0)' }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'inline-block bg-primary px-[0.08em] text-primary-foreground',
        className,
      )}
    >
      {targetText !== null ? scrambledText : children}
    </motion.span>
  )
}
