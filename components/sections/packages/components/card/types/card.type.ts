import { ItemProps } from "../../../types/item.type"

/**
 * CardProps interface defines the structure of a card object used in the application.
 * @property {ItemProps} pkg - The item object associated with the card.
 * @property {string} featuredBadge - The badge text for featured cards.
 * @property {string} cta - The call-to-action text for the card.
 * @property {(id: string) => void} onSelect - A callback function that is triggered when the card is selected, receiving the item's id as an argument.
 */
export interface CardProps {
  pkg: ItemProps
  featuredBadge: string
  cta: string
  onSelect: (id: string) => void
}