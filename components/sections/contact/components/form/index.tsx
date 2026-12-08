import {
  CONTACT_ERROR_CLASSES,
  CONTACT_FIELD_CLASSES,
  CONTACT_FIELD_ROW_CLASSES,
  CONTACT_FORM_CLASSES,
  CONTACT_LABEL_CLASSES,
  CONTACT_SUBMIT_BUTTON_CLASSES,
  CONTACT_SUBMIT_WRAPPER_CLASSES,
  CONTACT_TEXTAREA_CLASSES,
} from '../../constants'
import {
  SelectField,
  SubmitButton,
  TextareaField,
  TextField,
} from '@/components/ui'
import type { FormProps } from './types'
import { getContactTextFields } from './utils'

export function Form({
  copy,
  services,
  packages,
  form,
  errors,
  selectedPackage,
  submitting,
  onUpdate,
  onSubmit,
}: FormProps) {
  const textFields = getContactTextFields({ copy, form, errors })

  return (
    <form onSubmit={onSubmit} noValidate className={CONTACT_FORM_CLASSES}>
      {textFields.map((field) => (
        <TextField
          key={field.fieldKey}
          {...field}
          rowClassName={CONTACT_FIELD_ROW_CLASSES}
          labelClassName={CONTACT_LABEL_CLASSES}
          controlClassName={CONTACT_FIELD_CLASSES}
          errorClassName={CONTACT_ERROR_CLASSES}
          onChange={(value) => onUpdate(field.fieldKey, value)}
        />
      ))}

      <SelectField
        fieldKey="servicio"
        label={copy.labels.servicio}
        value={form.servicio}
        error={errors.servicio}
        placeholder={copy.chooseService}
        options={[
          ...services.map((service) => ({ value: service.id, label: service.name })),
          { value: 'custom', label: copy.customService },
        ]}
        rowClassName={CONTACT_FIELD_ROW_CLASSES}
        labelClassName={CONTACT_LABEL_CLASSES}
        controlClassName={CONTACT_FIELD_CLASSES}
        errorClassName={CONTACT_ERROR_CLASSES}
        onChange={(value) => onUpdate('servicio', value)}
      />

      <SelectField
        fieldKey="paquete"
        label={copy.labels.paquete}
        value={selectedPackage}
        error={errors.paquete}
        placeholder={copy.noPackage}
        options={packages.map((pkg) => ({
          value: pkg.id,
          label: `${pkg.name} — ${pkg.price}${pkg.period}`,
        }))}
        rowClassName={CONTACT_FIELD_ROW_CLASSES}
        labelClassName={CONTACT_LABEL_CLASSES}
        controlClassName={CONTACT_FIELD_CLASSES}
        errorClassName={CONTACT_ERROR_CLASSES}
        onChange={(value) => onUpdate('paquete', value)}
      />

      <TextareaField
        fieldKey="mensaje"
        label={copy.labels.mensaje}
        placeholder={copy.placeholders.mensaje}
        value={form.mensaje}
        error={errors.mensaje}
        rowClassName={CONTACT_FIELD_ROW_CLASSES}
        labelClassName={CONTACT_LABEL_CLASSES}
        controlClassName={CONTACT_TEXTAREA_CLASSES}
        errorClassName={CONTACT_ERROR_CLASSES}
        onChange={(value) => onUpdate('mensaje', value)}
      />

      <SubmitButton
        submitting={submitting}
        submitLabel={copy.submit}
        sendingLabel={copy.sending}
        wrapperClassName={CONTACT_SUBMIT_WRAPPER_CLASSES}
        className={CONTACT_SUBMIT_BUTTON_CLASSES}
      />
    </form>
  )
}
