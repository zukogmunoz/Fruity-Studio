import {
  BTS_MEMBER_ARTICLE_CLASSES,
  BTS_MEMBER_INFO_CLASSES,
} from '../../constants'
import { TeamMemberImage } from '../team-member-image'
import { TeamMemberHeader } from '../team-member-header'
import { TeamMemberQuote } from '../team-member-quote'
import { TeamMemberCardProps } from './types'

/** * Renders a card for a team member, including their image, name, role, and quote.
 * @param {TeamMemberCardProps} props - The properties for the team member card.
 * @returns {JSX.Element} An article element containing the team member's image, name, role, and quote.
 * @props {object} props.member - The team member object containing their details.
 * @props {string} props.member.name - The name of the team member.
 * @props {string} props.member.role - The role or position of the team member within the organization.
 * @props {string} props.member.image - The source URL of the team member's image.
 * @props {string} props.member.quote - The quote text of the team member.
 * @props {function} props.portraitAlt - A function that generates alternative text for the team member's image based on their name.
 */
export function TeamMemberCard({ member, portraitAlt }: TeamMemberCardProps) {
  return (
    <article className={BTS_MEMBER_ARTICLE_CLASSES}>
      <TeamMemberImage
        src={member.image}
        alt={portraitAlt(member.name)}
      />
      <div className={BTS_MEMBER_INFO_CLASSES}>
        <TeamMemberHeader name={member.name} role={member.role} />
        <TeamMemberQuote quote={member.quote} />
      </div>
    </article>
  )
}