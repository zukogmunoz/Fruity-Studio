'use client'

import { motion } from 'framer-motion'
import { useLocale } from '@/lib/i18n'
import {
  MARQUEE_KEYFRAMES,
  MARQUEE_TRACK_CLASSES,
  MARQUEE_TRANSITION,
  MARQUEE_WRAPPER_CLASSES,
} from './constants'
import { toScreenReaderText } from './utils'
import { MarqueeGroup } from './components'

/**
 * Marquee component displays a scrolling marquee of words.
 * It uses the useLocale hook to get the localized words and renders them in a continuous loop.
 *
 * @returns {JSX.Element} The rendered Marquee component.
 */
export function Marquee() {
  const words = useLocale().t.marquee

  return (
    <div className={MARQUEE_WRAPPER_CLASSES} style={{ background: '#000000'}}>
      <p className="sr-only">{toScreenReaderText(words)}</p>
      <motion.div
        className={MARQUEE_TRACK_CLASSES}
        animate={{ x: [...MARQUEE_KEYFRAMES.x] }}
        transition={MARQUEE_TRANSITION}
      >
        <MarqueeGroup words={words} />
        <MarqueeGroup words={words} />
      </motion.div>
    </div>
  )
}