import { contactInfo } from '@/lib/content'
import { Link } from '@/components/ui'
import {
  CONTACT_INFO_CLASSES,
  CONTACT_INFO_DOT_CLASSES,
  CONTACT_INFO_INTRO_CLASSES,
  CONTACT_INFO_LINKS_CLASSES,
  CONTACT_INFO_LINK_CLASSES,
  CONTACT_INFO_LOCATION_CLASSES,
} from '../../constants'
import type { InfoPanelProps } from './types'

/**
 * Info panel rendered alongside the contact form.
 *
 * Displays the section intro, direct contact links (email and WhatsApp),
 * and the location, pulling the copy from the dictionary and the actual
 * contact values from `contactInfo`.
 *
 * @param {InfoPanelProps} props - The component props.
 * @param {InfoPanelProps['copy']} props.copy - Dictionary strings for the contact section.
 * @returns {JSX.Element} The rendered info panel.
 *
 * @example
 * ```tsx
 * <InfoPanel copy={copy} />
 * ```
 */
export function InfoPanel({ copy }: InfoPanelProps) {
  return (
    <div className={CONTACT_INFO_CLASSES}>
      <span className={CONTACT_INFO_DOT_CLASSES} aria-hidden />
      <p className={CONTACT_INFO_INTRO_CLASSES}>{copy.intro}</p>
      <div className={CONTACT_INFO_LINKS_CLASSES}>
        <Link href={`mailto:${contactInfo.email}`} className={CONTACT_INFO_LINK_CLASSES}>
          {contactInfo.email}
        </Link>
        <Link
          href={contactInfo.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={CONTACT_INFO_LINK_CLASSES}
        >
          {copy.whatsappDirect}
        </Link>
        <span className={CONTACT_INFO_LOCATION_CLASSES}>{copy.location}</span>
      </div>
    </div>
  )
}
