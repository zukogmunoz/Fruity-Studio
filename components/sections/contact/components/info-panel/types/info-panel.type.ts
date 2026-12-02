import type { Dictionary } from '@/lib/content'

/**
 * Props for the info panel shown alongside the contact form.
 *
 * @property {Dictionary['contact']} copy - Dictionary strings for the contact section (headings, labels, and descriptive text).
 */
export interface InfoPanelProps {
  copy: Dictionary['contact']
}
