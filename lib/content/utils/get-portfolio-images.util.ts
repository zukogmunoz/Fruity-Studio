import type { ImageItem, PortfolioItem } from '../types'

/**
 * Returns the full gallery of a portfolio project (`images`, cover first),
 * falling back to the legacy single `image` field for remote data saved
 * before galleries existed.
 * @param {PortfolioItem} item - The portfolio item to resolve.
 * @returns {ImageItem[]} The project images, or an empty array when none exist.
 */
export function getPortfolioImages(item: PortfolioItem): ImageItem[] {
  if (item.images?.length) return item.images
  if (item.image) return [{ src: item.image, alt: item.title }]
  return []
}

/**
 * Returns the cover image of a portfolio project (its first gallery image).
 * @param {PortfolioItem} item - The portfolio item to resolve.
 * @returns {ImageItem} The cover image, or an empty-src entry titled with the item.
 */
export function getPortfolioCover(item: PortfolioItem): ImageItem {
  return getPortfolioImages(item)[0] ?? { src: '', alt: item.title }
}
