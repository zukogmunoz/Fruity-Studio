import { TeamPhotoProps } from "../../../types/team-photo.type"

/** * Represents the properties for a team gallery component.
 * @property {TeamPhoto[]} photos - An array of team photos to be displayed in the gallery.
 * @property {string} label - A label or title for the team gallery, used for accessibility and context.
 */
export interface TeamGalleryProps {
  photos: TeamPhotoProps[]
  label: string
}