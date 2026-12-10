import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { PORTFOLIO_EMPTY_CLASSES, PORTFOLIO_GRID_CLASSES } from '../../constants'
import type { GridProps } from './types'
import { GridItem } from '../grid-item'

/** * Renders a grid of portfolio items.
 * @param {GridProps} props - The properties for the grid.
 * @returns {JSX.Element} An unordered list element containing grid items for the portfolio.
 * @props {PortfolioItem[]} props.items - An array of portfolio items to display in the grid.
 * @props {function} props.onItemClick - A callback function to handle click events on grid items.
 * @props {function} props.viewLabel - A function that returns an accessible label for the view button of each item.
 * @props {Record<string, string>} props.categories - A mapping of category keys to their display labels.
 */
export function Grid({
  items,
  onItemClick,
  viewLabel,
  categories,
  emptyLabel,
}: GridProps) {
  if (items.length === 0) {
    return <p className={PORTFOLIO_EMPTY_CLASSES}>{emptyLabel}</p>
  }

  return (
    <LayoutGroup>
      <motion.ul layout className={PORTFOLIO_GRID_CLASSES}>
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <GridItem
              key={item.id}
              item={item}
              onClick={() => onItemClick(item.id)}
              viewLabel={viewLabel(item.title)}
              categoryLabel={categories[item.category]}
            />
          ))}
        </AnimatePresence>
      </motion.ul>
    </LayoutGroup>
  )
}