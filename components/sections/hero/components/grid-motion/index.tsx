'use client'

import { useReducedMotion } from 'framer-motion'
import { GridMotionRow } from './components'
import {
  GRID_MOTION_CONTAINER_CLASSES,
  GRID_MOTION_MASK_STYLE,
  GRID_MOTION_ROWS,
  GRID_MOTION_TILT_CLASSES,
} from './constants'
import type { GridMotionProps } from './types'
import { buildRowTrack } from './utils'

/**
 * GridMotion component renders a diagonal, animated grid of images inspired by
 * ReactBits GridMotion.
 *
 * Images are distributed across the configured rows (`GRID_MOTION_ROWS`), each
 * receiving a rotated and duplicated track via `buildRowTrack` for seamless
 * looping. Returns `null` when there are no images. Animation is disabled when
 * the user prefers reduced motion.
 *
 * @component
 * @param {GridMotionProps} props - The component props.
 * @returns {JSX.Element | null} The rendered animated grid, or `null` when empty.
 */
export function GridMotion({ images }: GridMotionProps) {
  const reduceMotion = useReducedMotion()
  if (images.length === 0) return null

  return (
    <div className={GRID_MOTION_CONTAINER_CLASSES} style={GRID_MOTION_MASK_STYLE}>
      <div className={GRID_MOTION_TILT_CLASSES}>
        {GRID_MOTION_ROWS.map((row, rowIndex) => (
          <GridMotionRow
            key={row.id}
            row={row}
            track={buildRowTrack(images, rowIndex)}
            reduceMotion={reduceMotion}
          />
        ))}
      </div>
    </div>
  )
}