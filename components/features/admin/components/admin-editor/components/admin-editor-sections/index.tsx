'use client'

import { EDITABLE_SECTIONS } from '../../../../constants'
import { AdminEditorSectionsProps } from './types'

/**
 * Section selector pills for the dictionary editor.
 *
 * Renders one pill per editable dictionary section from `EDITABLE_SECTIONS`,
 * highlighting the active one and invoking `onSelect` when a section is clicked.
 *
 * @component
 * @param {AdminEditorSectionsProps} props - The component props.
 * @returns {JSX.Element} The rendered section selector.
 */
export function AdminEditorSections({
  activeSection,
  onSelect,
}: AdminEditorSectionsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {EDITABLE_SECTIONS.map((sec) => (
        <button
          key={sec.key}
          type="button"
          onClick={() => onSelect(sec.key)}
          className={`rounded-full px-4 py-2 text-xs font-semibold uppercase transition ${
            activeSection === sec.key
              ? 'bg-surface text-surface-foreground'
              : 'bg-mist text-ink hover:bg-primary/15'
          }`}
        >
          {sec.label}
        </button>
      ))}
    </div>
  )
}