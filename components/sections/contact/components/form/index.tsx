import {
  CONTACT_CONSENT_CHECKBOX_CLASSES,
  CONTACT_CONSENT_LINK_CLASSES,
  CONTACT_CONSENT_ROW_CLASSES,
  CONTACT_CONSENT_TEXT_CLASSES,
  CONTACT_ERROR_CLASSES,
  CONTACT_FIELD_CLASSES,
  CONTACT_FIELD_ROW_CLASSES,
  CONTACT_FORM_CLASSES,
  CONTACT_HONEYPOT_CLASSES,
  CONTACT_LABEL_CLASSES,
  CONTACT_SUBMIT_BUTTON_CLASSES,
  CONTACT_SUBMIT_WRAPPER_CLASSES,
  CONTACT_TEXTAREA_CLASSES,
} from '../../constants'
import {
  Checkbox,
  Link,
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
  consent,
  canSubmit,
  onConsentChange,
  onUpdate,
  onSubmit,
}: FormProps) {
  const textFields = getContactTextFields({ copy, form, errors })

  return (
    <form onSubmit={onSubmit} noValidate className={CONTACT_FORM_CLASSES}>
      {/* Honeypot anti-bot: offscreen field bots fill, humans never see it. */}
      <div aria-hidden="true" className={CONTACT_HONEYPOT_CLASSES}>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website ?? ''}
          onChange={(event) => onUpdate('website', event.target.value)}
        />
      </div>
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

      <div className={CONTACT_CONSENT_ROW_CLASSES}>
        <Checkbox
          id="contact-consent"
          checked={consent}
          onChange={(event) => onConsentChange(event.target.checked)}
          className={CONTACT_CONSENT_CHECKBOX_CLASSES}
        />
        <label htmlFor="contact-consent" className={CONTACT_CONSENT_TEXT_CLASSES}>
          {copy.consentBefore}{' '}
          <Link href="/privacy" className={CONTACT_CONSENT_LINK_CLASSES}>
            {copy.privacyLink}
          </Link>{' '}
          {copy.consentAfter}
        </label>
      </div>

      <SubmitButton
        submitting={submitting}
        disabled={!canSubmit}
        submitLabel={copy.submit}
        sendingLabel={copy.sending}
        wrapperClassName={CONTACT_SUBMIT_WRAPPER_CLASSES}
        className={CONTACT_SUBMIT_BUTTON_CLASSES}
      />
    </form>
  )
}
