'use client'

import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Link } from '@/components/ui'
import type { NavLink } from '@/lib/content'

interface MobileMenuProps {
  isOpen: boolean
  label: string
  closeLabel: string
  links: NavLink[]
  languageControl: ReactNode
  onClose: () => void
}

export function MobileMenu({
  isOpen,
  label,
  closeLabel,
  links,
  languageControl,
  onClose,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-55 flex flex-col bg-[#171717] text-[#f7f7f2] lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <ul className="flex flex-1 flex-col justify-center gap-1 px-6">
            {links.map((link, index) => (
              <motion.li
                key={link.href}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + index * 0.05 }}
              >
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block font-display text-6xl font-medium uppercase leading-tight tracking-tight text-[#f7f7f2] transition hover:bg-primary hover:text-primary-foreground"
                >
                  {link.label}
                </Link>
              </motion.li>
            ))}
          </ul>

          <div className="flex items-center justify-between p-4">
            {languageControl}
            <button
              type="button"
              onClick={onClose}
              className="rounded-full bg-[#f7f7f2] px-6 py-4 text-sm font-semibold uppercase text-[#171717] transition hover:bg-primary hover:text-primary-foreground"
            >
              {closeLabel}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
