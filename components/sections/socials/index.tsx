'use client'

import { socialLinks } from '@/lib/content'
import { SectionHeading } from '@/components/shared/section-heading'
import { instagramUrl } from '@/lib/content'
import { useSocials } from './hooks'
import { FeedGrid, LinkItem } from './components'

/** * Renders the Socials section of the website, including social links and a feed grid.
 *
 * @returns {JSX.Element} The rendered Socials section.
 */
export function Socials() {
  const socials = useSocials()

  return (
    <section id="redes" className="px-4 py-7 md:px-6 md:py-32">
      <SectionHeading kicker={socials.kicker} title={socials.title} note={socials.note} />

      <ul className="divide-y divide-ink/15 border-b border-ink/15">
        {socialLinks.map((link) => (
          <LinkItem key={link.id} link={link} newTabLabel={socials.newTab} />
        ))}
      </ul>

      <FeedGrid posts={socials.feed} instagramUrl={instagramUrl} />
    </section>
  )
}