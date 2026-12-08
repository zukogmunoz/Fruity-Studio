/**
 * ObjectFieldEditorProps type defines the props for the object branch of the `FieldEditor` component.
 * @property {string} label - The label for the object field.
 * @property {Record<string, unknown>} value - The current object value.
 * @property {(next: Record<string, unknown>) => void} onChange - Callback fired with the updated object.
 */
export type ObjectFieldEditorProps = {
  label: string
  value: Record<string, unknown>
  onChange: (next: Record<string, unknown>) => void
}