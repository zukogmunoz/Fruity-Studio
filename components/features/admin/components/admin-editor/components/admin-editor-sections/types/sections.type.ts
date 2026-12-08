import type { Dictionary } from '@/lib/content'

/**
 * AdminEditorSectionsProps interface defines the props for the AdminEditorSections component.
 * @property {keyof Dictionary} activeSection - The dictionary section currently selected.
 * @property {(section: keyof Dictionary) => void} onSelect - Callback fired when a section is selected.
 */
export interface AdminEditorSectionsProps {
  activeSection: keyof Dictionary
  onSelect: (section: keyof Dictionary) => void
}