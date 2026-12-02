import { FormProps } from "./form.type"
import type { FieldKey } from '../../../types'
import type { TextFieldProps } from '@/components/ui/text-field/types'

/**
 * ...
 * @remarks
 * The following props from {@link TextFieldProps} are omitted:
 * - `fieldKey` (replaced by one typed as {@link FieldKey})
 * - `onChange` (handled by the form via `onUpdate`)
 * - `rowClassName`, `labelClassName`, `controlClassName`, `errorClassName`
 *   (applied by the layout container)
 */
export type ContactTextField = Omit<
  TextFieldProps,
  'fieldKey' | 'onChange' | 'rowClassName' | 'labelClassName' | 'controlClassName' | 'errorClassName'
> & { fieldKey: FieldKey }

export type TextFieldConfig = Pick<FormProps, 'copy' | 'form' | 'errors'>