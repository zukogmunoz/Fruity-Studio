import {
  MARQUEE_DOT_CLASSES,
  MARQUEE_ITEM_CLASSES,
  MARQUEE_WORD_CLASSES,
} from '../../constants'
import type { ItemProps } from './types'

/**
 * Item component represents a single item in the marquee.
 * It displays a word and a dot separator.
 *
 * @param {ItemProps} props - The properties for the Item component.
 * @param {string} props.word - The word to be displayed in the marquee item.
 * @returns {JSX.Element} The rendered Item component.
 */
export function Item({ word }: ItemProps) {
  return (
    <span className={MARQUEE_ITEM_CLASSES}>
      <span className={MARQUEE_WORD_CLASSES}>{word}</span>
      <span className={MARQUEE_DOT_CLASSES} />
    </span>
  )
}