'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import type { ImageItem } from '@/lib/content'
import {
  GRID_MOTION_CARD_CLASSES,
  GRID_MOTION_IMAGE_CLASSES,
} from '../../constants'
import type { GridMotionRowConfig } from '../../types'
import { GridMotionRowProps } from './types'

/**
 * Single animated horizontal row inside `GridMotion`.
 *
 * The row animates left or right (based on `row.direction`) between `-50%` and
 * `0%` at a linear, infinite loop, producing a seamless scroll because `track`
 * is duplicated. Animation is skipped when `reduceMotion` is `true`.
 *
 * @component
 * @param {GridMotionRowProps} props - The component props.
 * @returns {JSX.Element} The rendered animated row of image cards.
 */
export function GridMotionRow({
  row,
  track,
  reduceMotion,
}: GridMotionRowProps) {
  return (
    <motion.div
      className="flex shrink-0 gap-3"
      animate={
        reduceMotion
          ? undefined
          : { x: row.direction > 0 ? ['-50%', '0%'] : ['0%', '-50%'] }
      }
      transition={
        reduceMotion
          ? undefined
          : {
              repeat: Infinity,
              repeatType: 'loop',
              duration: row.duration,
              ease: 'linear',
            }
      }
    >
      {track.map((img, idx) => (
        <div key={`${row.id}-${idx}`} className={GRID_MOTION_CARD_CLASSES}>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="200px"
            className={GRID_MOTION_IMAGE_CLASSES}
          />
        </div>
      ))}
    </motion.div>
  )
}