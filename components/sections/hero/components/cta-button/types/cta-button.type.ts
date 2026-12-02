/** * Represents the properties for the call-to-action button component in the hero section.
 * @property {string} href - The URL that the button links to when clicked.
 * @property {string} label - The text displayed on the button.
 * @property {'primary' | 'secondary'} variant - The style variant of the button, either 'primary' or 'secondary'.
 */
export interface CtaButtonProps {
  href: string
  label: string
  variant: 'primary' | 'secondary'
}