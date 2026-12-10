'use client'

import { useCallback, useEffect, useState } from 'react'
import { getApp, getApps, initializeApp } from 'firebase/app'
import {
  collection,
  doc,
  getFirestore,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore'
import { FIREBASE_CONFIG } from '@/lib/cms'
import { ADMIN_INBOX_ERROR_TEXT } from '../components/admin-inbox/constants'
import type { ContactMessage } from '../types'

/**
 * Subscribes to `contact-submissions` in real time and exposes unread count + mark-as-read handler.
 */
export function useAdminInbox(
  onUnreadCountChange: (count: number) => void,
) {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG)
    const db = getFirestore(app)
    const q = query(
      collection(db, 'contact-submissions'),
      orderBy('lastSubmittedAt', 'desc'),
    )

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const next = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ContactMessage, 'id'>),
        }))
        setMessages(next)
        onUnreadCountChange(next.filter((m) => !m.read).length)
        setLoading(false)
        setError(null)
      },
      () => {
        setLoading(false)
        setError(ADMIN_INBOX_ERROR_TEXT)
      },
    )

    return () => unsubscribe()
  }, [onUnreadCountChange])

  const toggleMessage = useCallback(async (msg: ContactMessage) => {
    setSelectedId((prev) => (prev === msg.id ? null : msg.id))
    if (!msg.read) {
      const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG)
      const db = getFirestore(app)
      await updateDoc(doc(db, 'contact-submissions', msg.id), { read: true })
    }
  }, [])

  return { messages, selectedId, toggleMessage, loading, error }
}
