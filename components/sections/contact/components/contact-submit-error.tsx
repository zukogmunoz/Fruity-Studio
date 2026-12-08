import { CONTACT_SUBMIT_ERROR_CLASSES } from '../constants/contact-ui.constant'
import { ContactSubmitErrorProps } from '../types/contact.type'

/**
 * ContactSubmitError component renders the contact form submission error message
 * in an alert region for accessibility.
 *
 * @component
 * @param {ContactSubmitErrorProps} props - The component props.
 * @returns {JSX.Element} The rendered error message.
 */
export function ContactSubmitError({ error }: ContactSubmitErrorProps) {
  return (
    <p role="alert" className={CONTACT_SUBMIT_ERROR_CLASSES}>
      {error.message}
    </p>
  )
}