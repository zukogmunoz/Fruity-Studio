/** * Represents the properties for a language button component.
 * @property {string} code - The language code associated with the button (e.g., 'en', 'fr').
 * @property {boolean} isActive - Indicates whether the button is currently active (selected).
 * @property {(code: string) => void} onSelect - Callback function to handle the selection of the language button, receiving the language code as an argument.
 * @property {string} screenReaderLabel - The label for screen readers, providing context about the button's purpose.
 */
export interface LanguageButtonProps {
  code: string
  isActive: boolean
  onSelect: (code: string) => void
  screenReaderLabel: string
}