import {
  BTS_MEMBER_HEADER_CLASSES,
  BTS_MEMBER_NAME_CLASSES,
  BTS_MEMBER_ROLE_BADGE_CLASSES,
} from '../../constants'
import type { TeamMemberHeaderProps } from './types'
import { Heading } from '@/components/ui'

/** * Renders a header for a team member, including their name and role.
 * @param {TeamMemberHeaderProps} props - The properties for the team member header.
 * @returns {JSX.Element} A div element containing the team member's name and role.
 * @props {string} props.name - The name of the team member.
 * @props {string} props.role - The role or position of the team member within the organization.
 */
export function TeamMemberHeader({ name, role }: TeamMemberHeaderProps) {
  return (
    <div className={BTS_MEMBER_HEADER_CLASSES}>
      <Heading as="h3" className={BTS_MEMBER_NAME_CLASSES}>{name}</Heading>
      <span className={BTS_MEMBER_ROLE_BADGE_CLASSES}>{role}</span>
    </div>
  )
}