import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  PORTFOLIO_CARD_BADGE_CLASSES,
  PORTFOLIO_CARD_BUTTON_CLASSES,
  PORTFOLIO_CARD_IMAGE_CLASSES,
  PORTFOLIO_CARD_OVERLAY_CLASSES,
  PORTFOLIO_CARD_TITLE_CLASSES,
  PORTFOLIO_GRID_ITEM_CLASSES,
  PORTFOLIO_ITEM_ANIMATION,
} from '../../constants'
import { getPortfolioCover } from '@/lib/content'
import type { GridItemProps } from './types'

/** * Renders a grid item for the portfolio component.
 * @param {GridItemProps} props - The properties for the grid item.
 * @returns {JSX.Element} A list item element containing a button with an image and overlay for the portfolio item.
 * @props {PortfolioItem} props.item - The portfolio item data, including image, title, year, and dimensions.
 * @props {function} props.onClick - A callback function to handle click events on the grid item.
 * @props {string} props.viewLabel - An accessible label for the view button.
 * @props {string} props.categoryLabel - The display label for the item's category.
 */
export function GridItem({
  item,
  onClick,
  viewLabel,
  categoryLabel,
}: GridItemProps) {
  const cover = getPortfolioCover(item)

  return (
    <motion.li
      layout
      {...PORTFOLIO_ITEM_ANIMATION}
      className={PORTFOLIO_GRID_ITEM_CLASSES}
    >
      <button
        type="button"
        onClick={onClick}
        className={PORTFOLIO_CARD_BUTTON_CLASSES}
        aria-label={viewLabel}
      >
        <Image
          src={cover.src}
          alt={cover.alt || item.title}
          width={item.width}
          height={item.height}
          className={PORTFOLIO_CARD_IMAGE_CLASSES}
          loading="lazy"
        />
        <span className={PORTFOLIO_CARD_OVERLAY_CLASSES}>
          <span className={PORTFOLIO_CARD_TITLE_CLASSES}>{item.title}</span>
          <span className={PORTFOLIO_CARD_BADGE_CLASSES}>
            {categoryLabel} · {item.year}
          </span>
        </span>
      </button>
    </motion.li>
  )
}