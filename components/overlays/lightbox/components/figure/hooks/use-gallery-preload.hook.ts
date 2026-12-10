'use client'

import { useEffect } from 'react'
import type { ImageItem } from '@/lib/content'

/**
 * Preloads the whole gallery (keyed by the src list) so swiping feels instant
 * and photos don't pop in one by one.
 *
 * @param {ImageItem[]} images - The gallery images to preload.
 */
export function useGalleryPreload(images: ImageItem[]) {
  const galleryKey = images.map((image) => image.src).join('|')

  useEffect(() => {
    galleryKey.split('|').forEach((src) => {
      const preloader = new window.Image()
      preloader.src = src
    })
  }, [galleryKey])
}
