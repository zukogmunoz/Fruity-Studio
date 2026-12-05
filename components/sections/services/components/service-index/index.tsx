import { formatIndex } from '../../utils'
import { IndexProps } from './types'

/** * Index component displays a formatted index value.
 * It uses the formatIndex utility function to format the index with leading zeros.
 *
 * @param {IndexProps} props - The props for the Index component.
 * @param {number} props.index - The index value to be displayed.
 * @returns {JSX.Element} The rendered Index component.
 */
export function Index({ index }: IndexProps) {
  return (
    <span className="text-sm font-semibold text-ink/50 group-hover:text-primary-foreground">
      {formatIndex(index)}
    </span>
  )
}