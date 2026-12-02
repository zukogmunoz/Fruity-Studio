import { ItemProps } from "./item.type"

/**
 * ContentProps interface defines the structure of a content object used in the application.
 * @property {string} kicker - The kicker text for the content.
 * @property {string} title - The title text for the content.
 * @property {function} count - A function that takes a total number and returns a string representation.
 * @property {ItemProps[]} items - An array of item objects associated with the content.
 */
export interface ContentProps {
  kicker: string
  title: string
  count: (total: number) => string
  items: ItemProps[]
}