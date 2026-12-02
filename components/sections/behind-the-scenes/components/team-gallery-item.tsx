import Image from 'next/image'
import {
  BTS_GALLERY_IMAGE_CLASSES,
  BTS_GALLERY_ITEM_CLASSES,
} from '../constants'
import type { TeamPhotoProps } from '../types'

/** * Renders a gallery item for a team member's photo.
 * @param {TeamPhoto} props - The properties for the team photo.
 * @returns {JSX.Element} A list item element containing an image of the team member.
 * @props {string} props.src - The source URL of the team member's photo.
 * @props {string} props.alt - The alternative text for the team member's photo, used for accessibility.
 */
export function TeamGalleryItem({ src, alt }: TeamPhotoProps) {
  return (
    <li className={BTS_GALLERY_ITEM_CLASSES}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 640px) 21rem, 13.5rem"
        className={BTS_GALLERY_IMAGE_CLASSES}
      />
    </li>
  )
}