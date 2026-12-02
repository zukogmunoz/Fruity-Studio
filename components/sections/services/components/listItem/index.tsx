'use client'

import { FadeUp } from "@/components/shared/fade-up"
import { useStagger } from "../../hooks"
import { Row } from "../row"
import { ListItemProps } from "./types"

/** * ListItem component renders a list item with a fade-up animation.
 * It displays the index, name, and description of a service.
 *
 * @param {ListItemProps} props - The props for the ListItem component.
 * @param {ItemProps} props.service - The item object associated with the list item.
 * @param {number} props.index - The index of the list item in a list or collection.
 * @returns {JSX.Element} The rendered ListItem component.
 */
export function ListItem({ service, index }: ListItemProps) {
  const delay = useStagger(index)
  return (
    <li>
      <FadeUp delay={delay}>
        <Row service={service} index={index} />
      </FadeUp>
    </li>
  )
}