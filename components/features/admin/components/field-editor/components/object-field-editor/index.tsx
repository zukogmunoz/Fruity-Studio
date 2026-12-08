import { FieldEditor } from "../.."
import { FIELD_EDITOR_LABEL_CLASSES } from "../../constants"
import { ObjectFieldEditorProps } from "./types"

/**
 * ObjectFieldEditor component renders the object branch of `FieldEditor`.
 *
 * Optionally shows the object label and maps each entry to a nested `FieldEditor`,
 * rebuilding a shallow copy of the object (via `updateProp`) when a property changes.
 *
 * @component
 * @param {ObjectFieldEditorProps} props - The component props.
 * @returns {JSX.Element} The rendered object editor.
 */
export function ObjectFieldEditor({ label, value, onChange }: ObjectFieldEditorProps) {
  /**
   * Returns a shallow copy of `value` with `key` set to `nextVal`.
   * @param {string} key - The property key to update.
   * @param {unknown} nextVal - The new value for that key.
   */
  const updateProp = (key: string, nextVal: unknown) => {
    onChange({ ...value, [key]: nextVal })
  }

  return (
    <div className="flex flex-col gap-3">
      {label && <span className={FIELD_EDITOR_LABEL_CLASSES}>{label}</span>}

      {Object.entries(value).map(([key, childValue]) => (
        <FieldEditor
          key={key}
          label={key}
          value={childValue}
          onChange={(nextVal) => updateProp(key, nextVal)}
        />
      ))}
    </div>
  )
}