'use client'

import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react'
import type { ImageItem } from '@/lib/content'
import { LIGHTBOX_SWIPE_THRESHOLD_PX } from '../../../constants'
import type { FigureCarouselReturnProps } from '../types'

/**
 * Manages the lightbox gallery navigation state: current slide index and
 * animation direction, wrap-around `goTo`/`goNext`/`goPrevious` navigation,
 * ArrowLeft/ArrowRight keyboard support, and touch-swipe handlers.
 *
 * @param {ImageItem[]} images - The gallery images to navigate.
 * @returns {FigureCarouselReturnProps} The carousel state and handlers.
 */
export function useFigureCarousel(images: ImageItem[]): FigureCarouselReturnProps {
  const [[index, direction], setSlide] = useState<[number, number]>([0, 0])
  const touchStartX = useRef<number | null>(null)

  const goTo = useCallback(
    (target: number) => {
      if (images.length < 2) return
      setSlide(([current]) => {
        const wrapped = ((target % images.length) + images.length) % images.length
        if (wrapped === current) return [current, 0]
        return [wrapped, target > current ? 1 : -1]
      })
    },
    [images.length, setSlide],
  )

  const goNext = useCallback(() => goTo(index + 1), [goTo, index])
  const goPrevious = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrevious()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrevious])

  const onTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const onTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    touchStartX.current = null
    if (delta < -LIGHTBOX_SWIPE_THRESHOLD_PX) goNext()
    if (delta > LIGHTBOX_SWIPE_THRESHOLD_PX) goPrevious()
  }

  return { index, direction, goTo, goNext, goPrevious, onTouchStart, onTouchEnd }
}
