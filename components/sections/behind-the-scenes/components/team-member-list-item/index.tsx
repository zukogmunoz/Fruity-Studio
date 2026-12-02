'use client'

import { FadeUp } from '@/components/shared/fade-up'
import { useMemberStagger } from '../../hooks'
import { TeamMemberCard } from '../team-member-card'
import { TeamMemberListItemProps } from './types'

/** * Renders a list item for a team member, including their card and staggered animation.
 * @param {TeamMemberListItemProps} props - The properties for the team member list item.
 * @returns {JSX.Element} A FadeUp component containing the team member's card with staggered animation.
 * @props {TeamMember} props.member - The team member object containing their details.
 * @props {number} props.index - The index of the team member in the list, used for staggered animations.
 * @props {(name: string) => string} props.portraitAlt - A function that generates the alternative text for the team member's portrait image based on their name.
 */
export function TeamMemberListItem({
  member,
  index,
  portraitAlt,
}: TeamMemberListItemProps) {
  const delay = useMemberStagger(index)
  return (
    <FadeUp delay={delay}>
      <TeamMemberCard member={member} portraitAlt={portraitAlt} />
    </FadeUp>
  )
}