import { FOOTER_LINK_CLASSES, FOOTER_LIST_CLASSES } from "../../constants/footer.constant";
import { Column } from "../column";
import { NavProps } from "./types";
import { Link } from '@/components/ui';

/**
 * Renders a footer navigation region using a footer column.
 * The nav element is labeled for accessibility, and each link is rendered
 * as a list item keyed by its href.
 * @param {FooterNavProps} props - The properties for the footer navigation component.
 * @param {string} props.label - The accessible label for the navigation region, also used as the column title.
 * @param {{ href: string, label: string }[]} props.links - The list of navigation links, each with a URL and display label.
 * @returns {JSX.Element} A nav element containing a footer column with the links.
 */
export function Nav({ label, links }: NavProps) {
  return (
    <nav aria-label={label}>
      <Column title={label}>
        <ul className={FOOTER_LIST_CLASSES}>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={FOOTER_LINK_CLASSES}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Column>
    </nav>
  )
}