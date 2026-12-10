'use client'

import { useAdminEditor, useAdminInbox } from '../../hooks'
import { AdminInbox } from '../admin-inbox'
import { FieldEditor } from '../field-editor'
import {
  AdminEditorFooter,
  AdminEditorHeader,
  AdminEditorSections,
} from './components'

/**
 * Mobile-friendly dictionary editor and message inbox for Firestore.
 *
 * Renders the admin header with tab/locale controls, then switches between the
 * message inbox and the dictionary editor (section list, field editor, and save
 * footer) based on the active tab.
 *
 * @component
 * @param {Object} props - The component props.
 * @param {string} props.userEmail - The authenticated admin user's email.
 * @param {() => Promise<void>} props.onLogout - Signs the current admin out.
 * @returns {JSX.Element} The rendered admin editor.
 */
export function AdminEditor({
  userEmail,
  onLogout,
}: {
  userEmail: string
  onLogout: () => Promise<void>
}) {
  const {
    activeTab,
    setActiveTab,
    unreadCount,
    setUnreadCount,
    activeLocale,
    setActiveLocale,
    activeSection,
    setActiveSection,
    currentSectionValue,
    saving,
    statusMessage,
    updateSection,
    handleSave,
  } = useAdminEditor()

  // The inbox subscription lives here (not inside the inbox tab) so the
  // unread badge in the header stays up to date whatever tab is active.
  const inbox = useAdminInbox(setUnreadCount)

  return (
    <div className="min-h-screen bg-paper px-4 py-6 text-ink md:px-8">
      <AdminEditorHeader
        userEmail={userEmail}
        activeTab={activeTab}
        unreadCount={unreadCount}
        activeLocale={activeLocale}
        onTabChange={setActiveTab}
        onLocaleChange={setActiveLocale}
        onLogout={onLogout}
      />

      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        {activeTab === 'inbox' ? (
          <AdminInbox {...inbox} />
        ) : (
          <>
            <AdminEditorSections
              activeSection={activeSection}
              onSelect={setActiveSection}
            />

            <div className="rounded-3xl border border-ink/15 p-4 md:p-6">
              <FieldEditor
                label=""
                value={currentSectionValue}
                onChange={updateSection}
              />
            </div>

            <AdminEditorFooter
              activeLocale={activeLocale}
              activeSection={activeSection}
              saving={saving}
              statusMessage={statusMessage}
              onSave={handleSave}
            />
          </>
        )}
      </div>
    </div>
  )
}