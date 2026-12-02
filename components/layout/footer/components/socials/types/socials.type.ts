/**
 * Represents the properties for a social links component.
 * @property {string} label - The accessible label for the social links region.
 * @property {{ id: string, label: string, href: string }[]} socials - The list of social links, each with a unique id, display label, and URL.
 */
export interface SocialsProps {
  label: string
  socials: { id: string; label: string; href: string }[]
}