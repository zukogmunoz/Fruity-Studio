'use client'

import { Input, Textarea } from '@/components/ui'
import { ADMIN_INPUT_CLASSES } from '../../../constants'
import {
  FIELD_EDITOR_LABEL_CLASSES,
  FIELD_EDITOR_LONG_TEXT_THRESHOLD,
} from '../constants'

/**
 * PrimitiveField component renders a boolean checkbox or a text/textarea control
 * using `@/components/ui` primitives.
 *
 * Boolean values render as a checkbox. String values render as a single-line
 * `Input`, or a multi-line `Textarea` when the text exceeds
 * `FIELD_EDITOR_LONG_TEXT_THRESHOLD`.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.label - The field label.
 * @param {string | boolean} props.value - The current value.
 * @param {(next: string | boolean) => void} props.onChange - Callback fired with the updated value.
 * @returns {JSX.Element} The rendered primitive field control.
 */
export function PrimitiveField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string | boolean
  onChange: (next: string | boolean) => void
}) {
  if (typeof value === 'boolean') {
    return (
      <label className="flex items-center gap-2 text-sm font-medium">
        <input
          type="checkbox"
          checked={value}
          onChange={(e) => onChange(e.target.checked)}
          className="size-4 accent-primary"
        />
        <span className="capitalize">{label}</span>
      </label>
    )
  }

  const isLong = value.length > FIELD_EDITOR_LONG_TEXT_THRESHOLD

  return (
    <label className="flex flex-col gap-1 text-sm">
      <span className={FIELD_EDITOR_LABEL_CLASSES}>{label}</span>
      {isLong ? (
        <Textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={ADMIN_INPUT_CLASSES}
        />
      ) : (
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={ADMIN_INPUT_CLASSES}
        />
      )}
    </label>
  )
}