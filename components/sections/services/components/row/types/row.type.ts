import { ItemProps } from "../../../types/item.type"

/**
 * RowProps interface defines the structure of a row object used in the application.
 * @property {ItemProps} service - The item object associated with the row.
 * @property {number} index - The index of the row in a list or collection.
 */
export interface RowProps {
  service: ItemProps
  index: number
}