import { TeamMemberProps } from "../../../types/team-member.type"

/** * Represents the properties for a team member card component.
 * @property {TeamMember} member - The team member data to be displayed in the card.
 * @property {(name: string) => string} portraitAlt - A function that generates alternative text for the team member's portrait image based on their name.
 */
export interface TeamMemberCardProps {
  member: TeamMemberProps
  portraitAlt: (name: string) => string
}
