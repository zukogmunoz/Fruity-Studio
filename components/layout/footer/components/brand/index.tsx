import { FOOTER_BRAND_CLASSES, FOOTER_COPYRIGHT_CLASSES } from "../../constants/footer.constant";
import { BrandProps } from "./types";
import { Heading } from '@/components/ui';
import Image from "next/image";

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
       <Image
  src="/logo.png"
  alt=""
  width={1254}
  height={1254}
  priority
  className="w-90 h-90 object-contain invert"   // 48px x 48px
/>
      <p className={FOOTER_COPYRIGHT_CLASSES}>{copyright}</p>
    </>
  )
}