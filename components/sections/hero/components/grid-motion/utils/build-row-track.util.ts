import type { ImageItem } from '@/lib/content'

/**
 * Rotates `images` by `rowIndex` and duplicates the result for seamless infinite looping.
 *
 * The array is first rotated so each row starts at a different image, then
 * concatenated with itself so a CSS/animation loop can wrap without a visible jump.
 *
 * @param {ImageItem[]} images - The source images to rotate and duplicate.
 * @param {number} rowIndex - The row index used to offset the starting position.
 * @returns {ImageItem[]} The rotated, duplicated image array.
 */
export function buildRowTrack(
  images: ImageItem[],
  rowIndex: number,
): ImageItem[] {
  const offset = rowIndex % images.length
  const rotated = [...images.slice(offset), ...images.slice(0, offset)]
  return [...rotated, ...rotated]
}