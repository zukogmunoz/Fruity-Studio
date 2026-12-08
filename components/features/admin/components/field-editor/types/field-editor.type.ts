/**
 * FieldEditorProps interface defines the props for the recursive `FieldEditor` component.
 * @property {string} label - The label for the current field.
 * @property {unknown} value - The current value, which may be a primitive, object, or array.
 * @property {(next: unknown) => void} onChange - Callback fired with the updated value.
 */
export interface FieldEditorProps {
  label: string
  value: unknown
  onChange: (next: unknown) => void
}