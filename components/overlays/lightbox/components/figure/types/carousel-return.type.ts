import type { TouchEvent } from 'react'

/**
 * Return value of `useFigureCarousel`.
 * @interface FigureCarouselReturnProps
 * @property {number} index - Current slide index.
 * @property {number} direction - Last navigation direction (1 forward, -1 back, 0 none).
 * @property {(target: number) => void} goTo - Navigates to a slide (wraps around).
 * @property {() => void} goNext - Navigates to the next slide.
 * @property {() => void} goPrevious - Navigates to the previous slide.
 * @property {(e: TouchEvent<HTMLDivElement>) => void} onTouchStart - Touch-swipe start handler.
 * @property {(e: TouchEvent<HTMLDivElement>) => void} onTouchEnd - Touch-swipe end handler.
 */
export interface FigureCarouselReturnProps {
  index: number
  direction: number
  goTo: (target: number) => void
  goNext: () => void
  goPrevious: () => void
  onTouchStart: (e: TouchEvent<HTMLDivElement>) => void
  onTouchEnd: (e: TouchEvent<HTMLDivElement>) => void
}