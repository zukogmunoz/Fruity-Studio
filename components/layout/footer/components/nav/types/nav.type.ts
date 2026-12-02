/**
 * Represents the properties for a navigation component.
 * @property {string} label - The accessible label for the navigation region.
 * @property {{ href: string, label: string }[]} links - The list of navigation links, each with a URL and display label.
 */
export interface NavProps {
  label: string
  links: { href: string; label: string }[]
}