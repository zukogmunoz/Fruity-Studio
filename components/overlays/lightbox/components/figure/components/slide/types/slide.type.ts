import type { ImageItem } from '@/lib/content'

/**
 * Props for the Slide component.
 * @interface SlideProps
 * @property {ImageItem} image - The gallery image shown in this slide.
 * @property {string} title - Fallback alt text when the image has none.
 * @property {number} width - Cover image width in pixels (frame + intrinsic size).
 * @property {number} height - Cover image height in pixels (frame + intrinsic size).
 * @property {number} direction - Navigation direction driving the slide animation.
 * @property {boolean} isLoaded - Whether the image finished loading.
 * @property {(src: string) => void} onLoaded - Marks the image src as loaded.
 */
export interface SlideProps {
  image: ImageItem
  title: string
  width: number
  height: number
  direction: number
  isLoaded: boolean
  onLoaded: (src: string) => void
}
