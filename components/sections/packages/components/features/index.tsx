import { Check } from 'lucide-react'
import { usePackageStyles } from '../../hooks'
import { PACKAGE_CHECK_ICON_SIZE, PACKAGE_CHECK_ICON_STROKE } from '../../constants'
import { FeaturesProps } from './types'

/** * Renders the features of a package.
 *
 * @param {FeaturesProps} props - The props for the PackageFeatures component.
 * @param {ItemProps} props.pkg - The package item properties.
 * @returns {JSX.Element} The rendered PackageFeatures component.
 */
export function Features({ pkg }: FeaturesProps) {
  const { check } = usePackageStyles(pkg)

  return (
    <ul className="flex flex-1 flex-col gap-3">
      {pkg.items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check
            className={`mt-1 size-${PACKAGE_CHECK_ICON_SIZE} shrink-0 ${check}`}
            strokeWidth={PACKAGE_CHECK_ICON_STROKE}
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}