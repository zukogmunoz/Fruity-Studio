'use client'

import { useLocale } from '@/lib/i18n'
import { SectionHeading } from '@/components/shared/section-heading'
import { FadeUp } from '@/components/shared/fade-up'
import {
  BTS_INNER_CLASSES,
  BTS_MEMBERS_GRID_CLASSES,
  BTS_SECTION_CLASSES,
} from './constants'
import { TeamMemberListItem, TeamGallery } from './components'

/** * Renders the "Behind the Scenes" section of the website, including team members and a gallery.
 * @returns {JSX.Element} A section element containing the team members and gallery.
 */
export function BehindTheScenes() {
  const { team } = useLocale().t

  return (
    <section className={BTS_SECTION_CLASSES}>
      <div className={BTS_INNER_CLASSES}>
        <SectionHeading kicker={team.kicker} title={team.title} light />

        <div className={BTS_MEMBERS_GRID_CLASSES}>
          {team.members.map((member, i) => (
            <TeamMemberListItem
              key={member.id}
              member={member}
              index={i}
              portraitAlt={team.portraitAlt}
            />
          ))}
        </div>
      </div>

      <FadeUp>
        <TeamGallery photos={team.gallery} label={team.galleryLabel} />
      </FadeUp>
    </section>
  )
}