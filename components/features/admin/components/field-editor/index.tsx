'use client'

import {
  FIELD_EDITOR_LONG_TEXT_THRESHOLD,
} from './constants'
import type { FieldEditorProps } from './types'
import { ArrayFieldEditor, ObjectFieldEditor, PrimitiveField } from './components'

export { FIELD_EDITOR_LONG_TEXT_THRESHOLD }

/**
 * Returns `true` if the value is a plain object (non-null, non-array).
 * @param {unknown} value - The value to check.
 * @returns {value is Record<string, unknown>} `true` for plain objects.
 */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Recursive field editor.
 *
 * Renders automatically based on the `value` type:
 *  - string / boolean → primitive input
 *  - array            → list of nested editors
 *  - object           → group of nested editors
 *  - others           → nothing is rendered
 *
 * Functions, `null`, `undefined`, and numbers are not editable and render `null`.
 *
 * @component
 * @param {FieldEditorProps} props - The component props.
 * @returns {JSX.Element | null} The rendered editor for the given value, or `null` for unsupported types.
 */
export function FieldEditor({ label, value, onChange }: FieldEditorProps) {
  // No editamos funciones (callbacks, métodos, etc.)
  if (typeof value === 'function') return null

  // Casos primitivos editables
  if (typeof value === 'string' || typeof value === 'boolean') {
    return <PrimitiveField label={label} value={value} onChange={onChange} />
  }

  // Arrays → editor de lista
  if (Array.isArray(value)) {
    return <ArrayFieldEditor label={label} value={value} onChange={onChange} />
  }

  // Objetos → editor de propiedades
  if (isPlainObject(value)) {
    return <ObjectFieldEditor label={label} value={value} onChange={onChange} />
  }

  // null, undefined, números, etc. → no editables
  return null
}