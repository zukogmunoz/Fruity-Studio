'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ToastProps } from './types'

/**
 * Toast component renders a lightweight, non-blocking notification that animates
 * in and out of view. It uses `AnimatePresence` to handle enter/exit transitions
 * and exposes a polite live region for screen readers.
 *
 * @component
 * @param {ToastProps} props - The component props.
 * @returns {JSX.Element} The rendered toast (or an empty live region when hidden).
 */
export function Toast({
  visible,
  message,
  wrapperClassName = 'pointer-events-none fixed inset-x-0 bottom-24 z-70 flex justify-center px-4',
  className = 'rounded-full bg-primary px-6 py-4 font-semibold text-primary-foreground',
}: ToastProps) {
  return (
    <div aria-live="polite" className={wrapperClassName}>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            className={className}
            role="status"
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
