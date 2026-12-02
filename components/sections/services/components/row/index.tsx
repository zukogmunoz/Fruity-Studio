import { SERVICE_ROW_CLASSES } from '../../constants'
import { Description, Name, Index } from '../index'
import { RowProps } from './types'

/** * Row component represents a single row in a list of services.
 * It displays the index, name, and description of a service.
 *
 * @param {RowProps} props - The props for the Row component.
 * @param {ItemProps} props.service - The item object associated with the row.
 * @param {number} props.index - The index of the row in a list or collection.
 * @returns {JSX.Element} The rendered Row component.
 */
export function Row({ service, index }: RowProps) {
  return (
    <article className={SERVICE_ROW_CLASSES}>
      <Index index={index} />
      <Name name={service.name} />
      <Description description={service.description} />
    </article>
  )
}