import { HERO_CTA_GROUP_CLASSES, HERO_CTA_HREFS } from '../../constants'
import { CtaGroupProps } from './types'
import { CtaButton } from '../cta-button'

/** * Renders a group of call-to-action buttons for the hero section.
 *
 * @param {CtaGroupProps} props - The properties for the call-to-action group.
 * @param {string} props.primaryLabel - The text for the primary call-to-action button.
 * @param {string} props.secondaryLabel - The text for the secondary call-to-action button.
 * @returns {JSX.Element} - A div element containing the primary and secondary call-to-action buttons.
 */
export function CtaGroup({
  primaryLabel,
  secondaryLabel,
}: CtaGroupProps) {
  return (
    <div className={HERO_CTA_GROUP_CLASSES}>
      <CtaButton
        href={HERO_CTA_HREFS.primary}
        label={primaryLabel}
        variant="primary"
      />
      <CtaButton
        href={HERO_CTA_HREFS.secondary}
        label={secondaryLabel}
        variant="secondary"
      />
    </div>
  )
}