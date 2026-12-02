import { BTS_MEMBER_QUOTE_CLASSES } from '../../constants'
import { formatQuote } from '../../utils'
import type { TeamMemberQuoteProps } from './types'

/** * Renders a quote for a team member.
 * @param {TeamMemberQuoteProps} props - The properties for the team member quote.
 * @returns {JSX.Element} A blockquote element containing the team member's quote.
 * @props {string} props.quote - The quote text of the team member.
 */
export function TeamMemberQuote({ quote }: TeamMemberQuoteProps) {
  return (
    <blockquote className={BTS_MEMBER_QUOTE_CLASSES}>
      {formatQuote(quote)}
    </blockquote>
  )
}