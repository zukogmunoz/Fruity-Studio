/**
 * ArrayFieldEditorProps type defines the props for the array branch of the `FieldEditor` component.
 * @property {string} label - The label for the array field.
 * @property {unknown[]} value - The current array value.
 * @property {(next: unknown[]) => void} onChange - Callback fired with the updated array.
 */
export type ArrayFieldEditorProps = {
  label: string
  value: unknown[]
  onChange: (next: unknown[]) => void
}