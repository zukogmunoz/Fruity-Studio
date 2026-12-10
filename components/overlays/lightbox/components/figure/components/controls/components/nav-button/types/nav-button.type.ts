/**
 * Props for the NavButton component.
 * @interface NavButtonProps
 * @property {'previous' | 'next'} kind - Which direction the button navigates.
 * @property {string} label - Accessible label for the button.
 * @property {() => void} onClick - Callback fired on click.
 */
export interface NavButtonProps {
  kind: 'previous' | 'next'
  label: string
  onClick: () => void
}
