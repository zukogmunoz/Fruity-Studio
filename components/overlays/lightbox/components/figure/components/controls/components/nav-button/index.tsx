import { ChevronLeft, ChevronRight } from 'lucide-react'
import {
  LIGHTBOX_NEXT_BUTTON_CLASSES,
  LIGHTBOX_PREV_BUTTON_CLASSES,
} from '../../../../../../constants'
import type { NavButtonProps } from './types'

/**
 * NavButton component renders one carousel navigation arrow (previous or
 * next), positioned by its kind's constant classes.
 *
 * @component
 * @param {NavButtonProps} props - Props for the NavButton component.
 * @returns {JSX.Element} The rendered navigation button.
 */
export function NavButton({ kind, label, onClick }: NavButtonProps) {
  const Icon = kind === 'previous' ? ChevronLeft : ChevronRight
  const className = kind === 'previous' ? LIGHTBOX_PREV_BUTTON_CLASSES : LIGHTBOX_NEXT_BUTTON_CLASSES

  return (
    <button
      type="button"
      onClick={onClick}
      className={className}
      aria-label={label}
    >
      <Icon className="size-6" aria-hidden />
    </button>
  )
}
