'use client'

import { useEffect } from 'react'

/**
 * Custom hook to handle lightbox effects such as closing on Escape key press and preventing body scroll.
 * @param {boolean} isOpen - Indicates whether the lightbox is open.
 * @param {() => void} onClose - Callback function to handle the close action.
 */
export function useLightboxEffects(isOpen: boolean, onClose: () => void) {
  useEffect(() => {
    if (!isOpen) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])
}