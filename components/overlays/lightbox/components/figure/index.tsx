import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  LIGHTBOX_CAPTION_BADGE_CLASSES,
  LIGHTBOX_CAPTION_CLASSES,
  LIGHTBOX_CAPTION_TITLE_CLASSES,
  LIGHTBOX_FIGURE_CLASSES,
  LIGHTBOX_FIGURE_TRANSITION,
  LIGHTBOX_IMAGE_CLASSES,
} from '../../constants'
import type { FigureProps } from './types'

/**
 * Figure component renders an image with a caption for the lightbox.
 * @param {FigureProps} props - Props for the Figure component.
 * @returns {JSX.Element} The rendered Figure component.
 * @property {PortfolioItem} props.item - The portfolio item containing image and metadata.
 * @property {string} props.categoryLabel - Label for the category of the portfolio item.
 */
export function Figure({ item, categoryLabel }: FigureProps) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={LIGHTBOX_FIGURE_TRANSITION}
      className={LIGHTBOX_FIGURE_CLASSES}
      onClick={(e) => e.stopPropagation()}
    >
      <Image
        src={item.image}
        alt={item.title}
        width={item.width}
        height={item.height}
        className={LIGHTBOX_IMAGE_CLASSES}
      />
      <figcaption className={LIGHTBOX_CAPTION_CLASSES}>
        <span className={LIGHTBOX_CAPTION_TITLE_CLASSES}>{item.title}</span>
        <span className={LIGHTBOX_CAPTION_BADGE_CLASSES}>
          {categoryLabel} · {item.year}
        </span>
      </figcaption>
    </motion.figure>
  )
}