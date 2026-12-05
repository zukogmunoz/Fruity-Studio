'use client'

import { useLocale } from '@/lib/i18n'
import { LanguageToggle } from '@/components/features/language-toggle'
import { Link } from '@/components/ui'
import { ThemeToggleButton } from '@/components/features/theme-toggle'
import { MobileMenu } from '../components/mobile-menu'
import { useMobileMenu } from '../hooks/use-mobile-menu.hook'
import { NavbarHeader, NavbarList } from './components'

/**
 * Navbar component renders the site header with brand, language toggle, theme toggle,
 * desktop navigation links, a call-to-action button, and a full-screen animated mobile menu.
 *
 * The mobile menu locks body scroll while open and closes on `Escape` or when a link is clicked.
 *
 * @component
 * @returns {JSX.Element} The rendered navigation header.
 */
export function Navbar() {
  const { isOpen, setIsOpen } = useMobileMenu()
  const { t } = useLocale()

  return (
    <header>
     <NavbarHeader />
      <div className="fixed top-4 right-4 z-50 md:top-5 md:right-6">
        <LanguageToggle />
      </div>

      <ThemeToggleButton hidden={isOpen} />

      <nav
        aria-label={t.nav.label}
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 md:right-6 md:bottom-6"
      >
      <NavbarList nav={t.nav} />
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-full bg-surface px-6 py-4 text-sm font-semibold uppercase text-surface-foreground lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {t.nav.menu}
        </button>
        <Link
          href="#contacto"
          className="rounded-full bg-primary px-6 py-4 text-sm font-semibold uppercase text-primary-foreground transition hover:brightness-110"
        >
          {t.nav.cta}
        </Link>
      </nav>

      <MobileMenu
        isOpen={isOpen}
        label={t.nav.menu}
        closeLabel={t.nav.close}
        links={t.nav.links}
        languageControl={<LanguageToggle />}
        onClose={() => setIsOpen(false)}
      />
    </header>
  )
}
