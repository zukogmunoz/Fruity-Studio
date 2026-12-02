import { getLanguageButtonClasses } from '../../utils'
import type { LanguageButtonProps } from '../../types'

/**
 * Represents a button component for selecting a language.
 * @param {LanguageButtonProps} props - The properties for the language button component.
 * @param {string} props.code - The language code displayed on the button and used for selection.
 * @param {boolean} props.isActive - Indicates whether the language button is currently active.
 * @param {(code: string) => void} props.onSelect - Callback function invoked with the language code when the button is clicked.
 * @param {string} props.screenReaderLabel - The accessible label announced to screen readers.
 * @returns {JSX.Element} A button element that allows users to select a language.
 */
export function LanguageButton({
  code,
  isActive,
  onSelect,
  screenReaderLabel,
}: LanguageButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(code)}
      aria-pressed={isActive}
      lang={code}
      className={getLanguageButtonClasses(isActive)}
    >
      {code}
      <span className="sr-only">{screenReaderLabel}</span>
    </button>
  )
}