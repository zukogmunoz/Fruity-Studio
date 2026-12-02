import { ItemProps } from "@/components/sections/services/types"

/** * ListItemProps interface defines the structure of the props expected by the ListItem component.
 * It includes a service object of type ItemProps and an index number.
 * @property {ItemProps} service - The item object associated with the list item.
 * @property {number} index - The index of the list item in a list or collection.
 */
export interface ListItemProps {
  service: ItemProps
  index: number
}