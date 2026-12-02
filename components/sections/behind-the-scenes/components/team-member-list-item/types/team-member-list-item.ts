import { TeamMemberProps } from "@/components/sections/behind-the-scenes/types"

/** * Represents the properties for a team member list item component.
 * @property {TeamMember} member - The team member object containing their details.
 * @property {number} index - The index of the team member in the list, used for staggered animations.
 * @property {(name: string) => string} portraitAlt - A function that generates the alternative text for the team member's portrait image based on their name.
 */
export interface TeamMemberListItemProps {
  member: TeamMemberProps
  index: number
  portraitAlt: (name: string) => string
}