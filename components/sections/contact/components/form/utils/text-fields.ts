import { ContactTextField, TextFieldConfig } from "../types";

/**
 * Builds the configuration array for the contact form's text fields.
 *
 * Maps the form state (`copy`, `form`, `errors`) into a list of
 * {@link ContactTextField} descriptors for the `nombre`, `email`, and
 * `whatsapp` fields. Each descriptor wires the label, placeholder, value,
 * error message, input type, and autocomplete hint for its field.
 *
 * @param {TextFieldConfig} config - The form configuration slice.
 * @param {TextFieldConfig['copy']} config.copy - Dictionary strings for labels and placeholders.
 * @param {TextFieldConfig['form']} config.form - Current form field values.
 * @param {TextFieldConfig['errors']} config.errors - Validation errors keyed by field.
 * @returns {ContactTextField[]} The text field descriptors, in render order.
 *
 * @example
 * ```tsx
 * const fields = getContactTextFields({ copy, form, errors })
 * return fields.map((field) => <ContactTextField key={field.fieldKey} {...field} />)
 * ```
 */
export function getContactTextFields({ copy, form, errors }: TextFieldConfig): ContactTextField[] {
  return [
    {
      fieldKey: 'nombre',
      label: copy.labels.nombre,
      placeholder: copy.placeholders.nombre,
      value: form.nombre,
      error: errors.nombre,
      autoComplete: 'name',
    },
    {
      fieldKey: 'email',
      label: copy.labels.email,
      placeholder: copy.placeholders.email,
      value: form.email,
      error: errors.email,
      type: 'email',
      autoComplete: 'email',
    },
    {
      fieldKey: 'whatsapp',
      label: copy.labels.whatsapp,
      placeholder: copy.placeholders.whatsapp,
      value: form.whatsapp,
      error: errors.whatsapp,
      type: 'tel',
      autoComplete: 'tel',
    },
  ]
}
