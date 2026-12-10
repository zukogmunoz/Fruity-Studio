import {
  LIGHTBOX_CAPTION_BADGE_CLASSES,
  LIGHTBOX_CAPTION_CLASSES,
  LIGHTBOX_CAPTION_TITLE_CLASSES,
  LIGHTBOX_DESCRIPTION_CLASSES,
} from '../../../../constants'
import type { CaptionProps } from './types'

/**
 * Caption component renders the fixed caption below the carousel: the item
 * title, the category/year badge, and the description when present.
 *
 * @component
 * @param {CaptionProps} props - Props for the Caption component.
 * @returns {JSX.Element} The rendered caption block.
 */
export function Caption({ item, categoryLabel }: CaptionProps) {
  return (
    <>
      <figcaption className={LIGHTBOX_CAPTION_CLASSES}>
        <span className={LIGHTBOX_CAPTION_TITLE_CLASSES}>{item.title}</span>
        <span className={LIGHTBOX_CAPTION_BADGE_CLASSES}>
          {categoryLabel} · {item.year}
        </span>
      </figcaption>
      {item.description && <p className={LIGHTBOX_DESCRIPTION_CLASSES}>{item.description}</p>}
    </>
  )
}
