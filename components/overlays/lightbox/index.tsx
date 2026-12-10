'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { LIGHTBOX_OVERLAY_CLASSES } from './constants'
import { useLightboxEffects } from './hooks'
import type { LightboxProps } from './types'
import { CloseButton, Figure } from './components'

/** * Lightbox component renders a modal overlay displaying a portfolio item with an image and caption.
 * @param {LightboxProps} props - Props for the Lightbox component.
 * @returns {JSX.Element} The rendered Lightbox component.
 * @property {PortfolioItem | null} props.item - The portfolio item to be displayed in the lightbox, or null if no item is selected.
 * @property {() => void} props.onClose - Callback function to handle the close action.
 * @property {string} props.closeLabel - Label for the close button, used for accessibility purposes.
 * @property {string} props.categoryLabel - Label for the category of the portfolio item.
 */
export function Lightbox({
  item,
  onClose,
  closeLabel,
  categoryLabel,
  previousLabel,
  nextLabel,
}: LightboxProps) {
  useLightboxEffects(Boolean(item), onClose)

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className={LIGHTBOX_OVERLAY_CLASSES}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <CloseButton onClose={onClose} closeLabel={closeLabel} />
          <Figure
            key={item.id}
            item={item}
            categoryLabel={categoryLabel}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}