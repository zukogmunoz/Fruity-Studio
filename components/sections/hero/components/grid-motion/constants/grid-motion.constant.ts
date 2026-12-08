import type { GridMotionRowConfig } from '../types'

export const GRID_MOTION_ROWS: readonly GridMotionRowConfig[] = [
  { id: 'row-1', direction: -1, duration: 22 },
  { id: 'row-2', direction: 1, duration: 26 },
  { id: 'row-3', direction: -1, duration: 24 },
]

export const GRID_MOTION_CONTAINER_CLASSES =
  'relative flex size-full items-center justify-center overflow-hidden'

export const GRID_MOTION_TILT_CLASSES = 'flex w-[150%] -rotate-12 flex-col gap-3'

export const GRID_MOTION_CARD_CLASSES =
  'relative aspect-[4/3] w-44 shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-surface md:w-56'

export const GRID_MOTION_IMAGE_CLASSES =
  'object-cover grayscale transition duration-500 hover:grayscale-0'

export const GRID_MOTION_MASK_STYLE = {
  maskImage: 'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 18%, black 100%)',
} as const
