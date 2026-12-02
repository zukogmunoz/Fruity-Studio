import {
  HERO_KICKER_CLASSES,
  HERO_KICKER_DOT_CLASSES,
} from '../../constants'
import type { KickerProps } from './types'

/** * Renders a kicker component, which is a small piece of text typically used to introduce or highlight content.
 *
 * @param {KickerProps} props - The properties for the kicker component.
 * @param {string} props.kicker - The text to be displayed as the kicker.
 * @returns {JSX.Element} - A paragraph element containing the kicker text and a decorative dot.
 */
export function Kicker({ kicker }: KickerProps) {
  return (
    <p className={HERO_KICKER_CLASSES}>
      <span className={HERO_KICKER_DOT_CLASSES} aria-hidden />
      {kicker}
    </p>
  )
}