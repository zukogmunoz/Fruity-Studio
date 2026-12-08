import {
  ADMIN_HEADER_EMAIL_CLASSES,
  ADMIN_HEADER_TITLE_CLASSES,
} from '../constants'
import type { AdminEditorTitleProps } from '../types'

/**
 * AdminEditorTitle component renders the admin header title and the authenticated user's email.
 * @component
 * @param {AdminEditorTitleProps} props - The component props.
 * @returns {JSX.Element} The rendered title block.
 */
export function AdminEditorTitle({ title, userEmail }: AdminEditorTitleProps) {
  return (
    <div>
      <h1 className={ADMIN_HEADER_TITLE_CLASSES}>{title}</h1>
      <p className={ADMIN_HEADER_EMAIL_CLASSES}>{userEmail}</p>
    </div>
  )
}