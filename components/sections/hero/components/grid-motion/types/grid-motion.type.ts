import type { ImageItem } from '@/lib/content'

/**
 * GridMotionProps interface defines the props for the GridMotion component.
 * @property {ImageItem[]} images - The images to distribute across the animated rows.
 */
export interface GridMotionProps {
  images: ImageItem[]
}