import { BTS_GALLERY_LIST_CLASSES } from '../../constants'
import type { TeamGalleryProps } from './types'
import { TeamGalleryItem } from '../team-gallery-item'

/** * Renders a gallery of team member photos.
 * @param {TeamGalleryProps} props - The properties for the team gallery.
 * @returns {JSX.Element} An unordered list element containing gallery items for each team member photo.
 * @props {TeamPhoto[]} props.photos - An array of team member photos to be displayed in the gallery.
 * @props {string} props.label - The aria-label for the gallery, used for accessibility.
 */
export function TeamGallery({ photos, label }: TeamGalleryProps) {
  return (
    <ul
      className={BTS_GALLERY_LIST_CLASSES}
      aria-label={label}
      tabIndex={0}
    >
      {photos.map((photo) => (
        <TeamGalleryItem key={photo.src} {...photo} />
      ))}
    </ul>
  )
}