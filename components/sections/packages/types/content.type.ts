import { ItemProps } from "./item.type"

/**
 * ContentProps interface defines the structure of a content object used in the application.
 * @property {string} kicker - The kicker text for the content.
 * @property {string} title - The title text for the content.
 * @property {string} note - The note text for the content.
 * @property {string} featuredBadge - The badge text for featured content.
 * @property {string} cta - The call-to-action text for the content.
 * @property {ItemProps[]} items - An array of item objects associated with the content.
 */
export interface ContentProps {
  kicker: string
  title: string
  note: string
  featuredBadge: string
  cta: string
  items: ItemProps[]
}