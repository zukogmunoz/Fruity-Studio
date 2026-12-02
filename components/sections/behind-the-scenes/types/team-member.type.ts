/** * Represents a team member with their details.
 * @property {string} id - The unique identifier for the team member.
 * @property {string} name - The name of the team member.
 * @property {string} role - The role or position of the team member within the organization.
 * @property {string} quote - A quote or statement from the team member.
 * @property {string} image - The URL of the team member's image.
 */
export interface TeamMemberProps {
  id: string
  name: string
  role: string
  quote: string
  image: string
}
