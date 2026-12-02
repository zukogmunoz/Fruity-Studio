'use client'

import { useEffect, useState } from 'react'

/**
 * Hook that manages the mobile menu open/close state.
 *
 * While open, it locks body scroll (`overflow: hidden`) and closes the menu
 * when the `Escape` key is pressed. Both effects are cleaned up when the menu
 * closes or the component unmounts.
 *
 * @returns {{ isOpen: boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }}
 * Whether the menu is open, and its setter.
 *
 * @example
 * ```tsx
 * const { isOpen, setIsOpen } = useMobileMenu()
 * ```
 */
export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return { isOpen, setIsOpen }
}
