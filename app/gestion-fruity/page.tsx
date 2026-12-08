import type { Metadata } from 'next'
import { AdminPanel } from '@/components/features/admin'

/**
 * Route metadata for the admin page, excluding it from search engine indexing.
 * @type {Metadata}
 */
export const metadata: Metadata = {
  title: 'Admin — Fruity Studio',
  robots: {
    index: false,
    follow: false,
  },
}

/**
 * Admin route page that renders the protected `AdminPanel`.
 * @component
 * @returns {JSX.Element} The rendered admin page.
 */
export default function AdminPage() {
  return <AdminPanel />
}