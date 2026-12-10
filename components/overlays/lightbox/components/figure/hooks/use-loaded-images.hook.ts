'use client'

import { useState } from 'react'
import type { LoadedImagesReturnProps } from '../types'

/**
 * Tracks which gallery images have finished loading (by src) so slides can
 * show a skeleton/spinner and stay at opacity-0 until their photo is ready.
 *
 * @returns {LoadedImagesReturnProps} The loaded check and marker.
 */
export function useLoadedImages(): LoadedImagesReturnProps {
  const [loadedSrcs, setLoadedSrcs] = useState<ReadonlySet<string>>(new Set())

  const markLoaded = (src: string) => {
    setLoadedSrcs((prev) => {
      if (prev.has(src)) return prev
      const next = new Set(prev)
      next.add(src)
      return next
    })
  }

  const isLoaded = (src: string) => loadedSrcs.has(src)

  return { isLoaded, markLoaded }
}
