import { FOOTER_BRAND_CLASSES, FOOTER_COPYRIGHT_CLASSES } from "../../constants/footer.constant";
import { BrandProps } from "./types";
import { Heading } from '@/components/ui';

/**
 * Renders the footer brand name and copyright text.
 * The brand name is marked as decorative with `aria-hidden`, while the
 * copyright text is exposed to assistive technology.
 * @param {FooterBrandProps} props - The properties for the footer brand component.
 * @param {string} props.name - The brand or company name.
 * @param {string} props.copyright - The copyright text displayed below the brand name.
 * @returns {JSX.Element} A fragment containing the brand and copyright paragraphs.
 */
export function Brand({ name, copyright }: BrandProps) {
  return (
    <>
      <Heading as="p" className={FOOTER_BRAND_CLASSES} aria-hidden>
        {name}
      </Heading>
      <p className={FOOTER_COPYRIGHT_CLASSES}>{copyright}</p>
    </>
  )
}