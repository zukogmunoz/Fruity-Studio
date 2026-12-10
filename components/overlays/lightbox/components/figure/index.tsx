import { AnimatePresence, motion } from 'framer-motion'
import { getPortfolioImages } from '@/lib/content'
import {
  LIGHTBOX_CAROUSEL_CLASSES,
  LIGHTBOX_FIGURE_CLASSES,
  LIGHTBOX_FIGURE_TRANSITION,
} from '../../constants'
import { Caption, Controls, Slide } from './components'
import { useFigureCarousel, useGalleryPreload, useLoadedImages } from './hooks'
import type { FigureProps } from './types'

/**
 * Figure component renders the lightbox gallery of a portfolio item as an
 * Instagram-style carousel: the item's images can be navigated with arrows,
 * keyboard, dots, or touch swipe, while the title, category badge, and
 * description stay fixed below the image.
 *
 * Navigation state lives in `useFigureCarousel`, gallery preloading in
 * `useGalleryPreload`, and per-photo load tracking in `useLoadedImages`.
 * The slide, overlay controls, and caption are separate subcomponents under
 * `./components`.
 *
 * @component
 * @param {FigureProps} props - Props for the Figure component.
 * @property {PortfolioItem} props.item - The portfolio item containing the gallery and metadata.
 * @property {string} props.categoryLabel - Label for the category of the portfolio item.
 * @property {string} props.previousLabel - Accessible label for the previous-image button.
 * @property {string} props.nextLabel - Accessible label for the next-image button.
 */
export function Figure({ item, categoryLabel, previousLabel, nextLabel }: FigureProps) {
  const images = getPortfolioImages(item)
  const { index, direction, goTo, goNext, goPrevious, onTouchStart, onTouchEnd } =
    useFigureCarousel(images)
  useGalleryPreload(images)
  const { isLoaded, markLoaded } = useLoadedImages()

  const current = images[index] ?? images[0]
  if (!current) return null

  const hasMultiple = images.length > 1
  const isCurrentLoaded = isLoaded(current.src)

  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={LIGHTBOX_FIGURE_TRANSITION}
      className={LIGHTBOX_FIGURE_CLASSES}
      onClick={(e) => e.stopPropagation()}
    >
      <div
        aria-busy={!isCurrentLoaded}
        className={LIGHTBOX_CAROUSEL_CLASSES}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <Slide
            key={index}
            image={current}
            title={item.title}
            width={item.width}
            height={item.height}
            direction={direction}
            isLoaded={isCurrentLoaded}
            onLoaded={markLoaded}
          />
        </AnimatePresence>

        {hasMultiple && (
          <Controls
            index={index}
            images={images}
            previousLabel={previousLabel}
            nextLabel={nextLabel}
            onPrevious={goPrevious}
            onNext={goNext}
            onSelect={goTo}
          />
        )}
      </div>

      <Caption item={item} categoryLabel={categoryLabel} />
    </motion.figure>
  )
}
