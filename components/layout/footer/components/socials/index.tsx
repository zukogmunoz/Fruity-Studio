import { FOOTER_LINK_CLASSES, FOOTER_LIST_CLASSES } from "../../constants/footer.constant";
import { Column } from "../column";
import { SocialsProps } from "./types";
import { Link } from '@/components/ui';

/**
 * Renders a footer column listing social links.
 * Each social link is rendered as a list item keyed by its id and opens
 * in a new tab with safe rel attributes.
 * @param {FooterSocialsProps} props - The properties for the footer socials component.
 * @param {string} props.label - The column title and label for the social links group.
 * @param {{ id: string, label: string, href: string }[]} props.socials - The list of social links, each with a unique id, display label, and URL.
 * @returns {JSX.Element} A footer column containing the social links list.
 */
export function Socials({ label, socials }: SocialsProps) {
  return (
    <Column title={label}>
      <ul className={FOOTER_LIST_CLASSES}>
        {socials.map((s) => (
          <li key={s.id}>
            <Link
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={FOOTER_LINK_CLASSES}
            >
              {s.label}
            </Link>
          </li>
        ))}
      </ul>
    </Column>
  )
}