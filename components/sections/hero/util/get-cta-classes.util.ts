import { CtaButtonProps } from "../components/cta-button/types";
import { HERO_CTA_BUTTON_BASE_CLASSES, HERO_CTA_VARIANTS } from "../constants";

/**
 * Returns the appropriate CSS classes for a call-to-action button based on its variant.
 *
 * @param {CtaButtonProps['variant']} variant - The variant of the button, either 'primary' or 'secondary'.
 * @returns {string} - The combined CSS classes for the button.
 */
export function getCtaClasses(variant: CtaButtonProps['variant']) {
  return `${HERO_CTA_BUTTON_BASE_CLASSES} ${HERO_CTA_VARIANTS[variant]}`
}