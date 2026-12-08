'use client'

import { useCallback, useState } from 'react'
import type { Dictionary, Locale } from '@/lib/content'
import { saveDictionaryToFirestore } from '@/lib/cms'
import { useAppSelector } from '@/lib/store'
import type { AdminTab } from '../types'

/**
 * Hook that manages draft state, Firestore sync, active tab/locale/section, and
 * save status for `AdminEditor`.
 *
 * Drafts start as a reference to the CMS dictionaries from the store. Once the
 * user edits a section (`updateSection`), `isDirty` becomes `true` and drafts
 * diverge from the store until `handleSave` persists them via
 * `saveDictionaryToFirestore`.
 *
 * @returns {Object} The admin editor state and actions.
 * @returns {AdminTab} return.activeTab - The currently active tab.
 * @returns {(tab: AdminTab) => void} return.setActiveTab - Updates the active tab.
 * @returns {number} return.unreadCount - Number of unread inbox messages.
 * @returns {(count: number) => void} return.setUnreadCount - Updates the unread count.
 * @returns {Locale} return.activeLocale - The locale currently being edited.
 * @returns {(locale: Locale) => void} return.setActiveLocale - Updates the active locale.
 * @returns {keyof Dictionary} return.activeSection - The section currently being edited.
 * @returns {(section: keyof Dictionary) => void} return.setActiveSection - Updates the active section.
 * @returns {unknown} return.currentSectionValue - The current value of the active section.
 * @returns {boolean} return.saving - Whether a save is in progress.
 * @returns {string | null} return.statusMessage - The latest save status message.
 * @returns {(nextSection: unknown) => void} return.updateSection - Updates the active section draft.
 * @returns {() => Promise<void>} return.handleSave - Persists the current locale draft to Firestore.
 */
export function useAdminEditor() {
  const cmsDictionaries = useAppSelector((state) => state.cms.dictionaries)
  const [activeTab, setActiveTab] = useState<AdminTab>('content')
  const [unreadCount, setUnreadCount] = useState(0)
  const [activeLocale, setActiveLocale] = useState<Locale>('es')
  const [activeSection, setActiveSection] = useState<keyof Dictionary>('hero')
  const [drafts, setDrafts] = useState<Record<Locale, Dictionary>>(cmsDictionaries)
  const [isDirty, setIsDirty] = useState(false)
  const [saving, setSaving] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const currentDrafts = isDirty ? drafts : cmsDictionaries

  const updateSection = useCallback(
    (nextSection: unknown) => {
      setIsDirty(true)
      setDrafts((prev) => {
        const base = isDirty ? prev : cmsDictionaries
        return {
          ...base,
          [activeLocale]: {
            ...base[activeLocale],
            [activeSection]: nextSection,
          },
        }
      })
    },
    [activeLocale, activeSection, cmsDictionaries, isDirty],
  )

  const handleSave = useCallback(async () => {
    setSaving(true)
    setStatusMessage(null)
    try {
      await saveDictionaryToFirestore(activeLocale, currentDrafts[activeLocale])
      setIsDirty(false)
      setStatusMessage(`Guardado en Firestore (${activeLocale.toUpperCase()})`)
    } catch {
      setStatusMessage('Error al guardar en Firestore. Revisá tu conexión.')
    } finally {
      setSaving(false)
    }
  }, [activeLocale, currentDrafts])

  return {
    activeTab,
    setActiveTab,
    unreadCount,
    setUnreadCount,
    activeLocale,
    setActiveLocale,
    activeSection,
    setActiveSection,
    currentSectionValue: currentDrafts[activeLocale][activeSection],
    saving,
    statusMessage,
    updateSection,
    handleSave,
  }
}