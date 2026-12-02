import { EMAIL_REGEX, WHATSAPP_REGEX } from "../constants"
import type { DataProps, Errors, Rule } from "../types"
import type { Dictionary } from "@/lib/content"

/**
 * Validates contact form data and returns a collection of field errors.
 * @param {DataProps} data - The contact form data to validate.
 * @param {Dictionary['contact']['errors']} msg - The localized error messages.
 * @returns {Errors} Error messages keyed by field name; empty if all validations pass.
 */
export function validateContact(
  data: DataProps,
  msg: Dictionary['contact']['errors'],
): Errors {
  const rules: Partial<Record<keyof Errors, Rule>> = {
    nombre:   { value: data.nombre.trim(),   required: msg.nombre },
    email:    {
      value: data.email.trim(),
      required: msg.email,
      validate: (v) => (EMAIL_REGEX.test(v) ? undefined : msg.emailInvalid),
    },
    whatsapp: {
      value: data.whatsapp.trim(),
      required: msg.whatsapp,
      validate: (v) => (WHATSAPP_REGEX.test(v) ? undefined : msg.whatsappInvalid),
    },
    servicio: { value: data.servicio,        required: msg.servicio },
    mensaje:  { value: data.mensaje.trim(),  required: msg.mensaje },
  }

  return Object.fromEntries(
    Object.entries(rules)
      .map(([field, rule]) => {
        const error = rule.value ? rule.validate?.(rule.value) : rule.required
        return error ? [field, error] : null
      })
      .filter((entry): entry is [string, string] => entry !== null),
  ) as Errors
}