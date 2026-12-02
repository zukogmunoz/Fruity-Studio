/**
 * ItemProps interface defines the structure of an item object used in the application.
 * @property {string} id - The unique identifier for the item.
 * @property {string} name - The name of the item.
 * @property {string} tagline - A brief description or tagline for the item.
 * @property {string} price - The price of the item.
 * @property {string} period - The billing period for the item (e.g., monthly, yearly).
 * @property {boolean} [featured] - Optional flag indicating if the item is featured.
 * @property {string[]} items - An array of strings representing additional features or details of the item.
 */
export interface ItemProps {
  id: string
  name: string
  tagline: string
  price: string
  period: string
  featured?: boolean
  items: string[]
}