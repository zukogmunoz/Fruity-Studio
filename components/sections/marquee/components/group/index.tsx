import { MARQUEE_GROUP_CLASSES } from '../../constants'
import type { GroupProps } from './types'
import { Item } from '../item'

/**
 * MarqueeGroup component represents a group of marquee items.
 * It takes an array of words and renders each word as a MarqueeItem component.
 *
 * @param {GroupProps} props - The properties for the MarqueeGroup component.
 * @param {string[]} props.words - An array of words to be displayed in the marquee group.
 * @returns {JSX.Element} The rendered MarqueeGroup component.
 */
export function MarqueeGroup({ words }: GroupProps) {
  return (
    <div className={MARQUEE_GROUP_CLASSES} aria-hidden>
      {words.map((word) => (
        <Item key={word} word={word} />
      ))}
    </div>
  )
}