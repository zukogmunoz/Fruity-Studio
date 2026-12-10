import type { ImageItem } from '@/lib/content'

/**
 * Props for the Controls component.
 * @interface ControlsProps
 * @property {number} index - Current slide index.
 * @property {ImageItem[]} images - The gallery images (one dot per image).
 * @property {string} previousLabel - Accessible label for the previous-image button.
 * @property {string} nextLabel - Accessible label for the next-image button.
 * @property {() => void} onPrevious - Navigates to the previous slide.
 * @property {() => void} onNext - Navigates to the next slide.
 * @property {(index: number) => void} onSelect - Navigates to a specific slide (dots).
 */
export interface ControlsProps {
  index: number
  images: ImageItem[]
  previousLabel: string
  nextLabel: string
  onPrevious: () => void
  onNext: () => void
  onSelect: (index: number) => void
}
