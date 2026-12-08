import { FieldEditor } from "../.."
import { FIELD_EDITOR_LABEL_CLASSES } from "../../constants"
import { ArrayFieldEditorProps } from "./types"

/**
 * ArrayFieldEditor component renders the array branch of `FieldEditor`.
 *
 * Displays the array label with its length and maps each item to a nested
 * `FieldEditor` inside a bordered row. Item updates rebuild a new array
 * (via `updateItem`) without mutating the original.
 *
 * @component
 * @param {ArrayFieldEditorProps} props - The component props.
 * @returns {JSX.Element} The rendered array editor.
 */
export function ArrayFieldEditor({ label, value, onChange }: ArrayFieldEditorProps) {
  /**
   * Returns a new array with the item at `index` replaced by `nextItem`.
   * @param {number} index - The index to update.
   * @param {unknown} nextItem - The new value for that index.
   */
  const updateItem = (index: number, nextItem: unknown) => {
    const copy = [...value]
    copy[index] = nextItem
    onChange(copy)
  }

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-ink/15 p-3">
      <span className={FIELD_EDITOR_LABEL_CLASSES}>
        {label} ({value.length})
      </span>

      {value.map((item, index) => (
        <div
          key={index}
          className="rounded-xl border border-ink/10 bg-mist/40 p-3"
        >
          <FieldEditor
            label={`#${index + 1}`}
            value={item}
            onChange={(nextItem) => updateItem(index, nextItem)}
          />
        </div>
      ))}
    </div>
  )
}