/**
 * ResendEmailBodyProps interface defines the request body sent to the Resend API.
 * @property {string} from - Sender address.
 * @property {string[]} to - Recipient addresses.
 * @property {string} [reply_to] - Optional reply-to address.
 * @property {string} subject - Email subject.
 * @property {string} text - Plain-text email body.
 */
export interface ResendEmailBodyProps {
  from: string
  to: string[]
  reply_to?: string
  subject: string
  text: string
}