import type { CSSProperties } from 'react'
import {
  LIGHTBOX_SLIDE_FALLBACK_ASPECT_RATIO,
  LIGHTBOX_SLIDE_MAX_HEIGHT,
} from '../../../constants'

/**
 * Builds the fixed-frame slide box style from the cover dimensions: the
 * aspect ratio keeps the carousel size stable while a photo loads, and the
 * max width derived from the max height caps tall photos at that height.
 *
 * @param {number} [width] - Cover image width in pixels.
 * @param {number} [height] - Cover image height in pixels.
 * @returns {CSSProperties} The slide box inline style.
 */
export function getSlideFrameStyle(width?: number, height?: number): CSSProperties {
  if (!width || !height) {
    return { aspectRatio: LIGHTBOX_SLIDE_FALLBACK_ASPECT_RATIO }
  }

  return {
    aspectRatio: `${width} / ${height}`,
    maxWidth: `calc(${LIGHTBOX_SLIDE_MAX_HEIGHT} * ${width} / ${height})`,
  }
}
