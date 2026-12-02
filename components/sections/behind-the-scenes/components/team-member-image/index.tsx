import Image from 'next/image'
import {
  BTS_MEMBER_IMAGE_CLASSES,
  BTS_MEMBER_IMAGE_WRAPPER_CLASSES,
} from '../../constants'
import type { TeamMemberImageProps } from './types'

/** * Renders an image for a team member.
 * @param {TeamMemberImageProps} props - The properties for the team member image.
 * @returns {JSX.Element} A div element containing an image of the team member.
 * @props {string} props.src - The source URL of the team member's image.
 * @props {string} props.alt - The alternative text for the team member's image, used for accessibility.
 */
export function TeamMemberImage({ src, alt }: TeamMemberImageProps) {
  return (
    <div className={BTS_MEMBER_IMAGE_WRAPPER_CLASSES}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 37.5vw, 75vw"
        className={BTS_MEMBER_IMAGE_CLASSES}
      />
    </div>
  )
}