import { usePackageStyles } from "../../hooks"
import { PriceProps } from "./types"

/** * @file index.tsx
 * @description This file contains the implementation of the PackagePrice component.
 * @param {PriceProps} props - The props for the PackagePrice component.
 * @param {ItemProps} props.pkg - The package item properties.
 * @returns {JSX.Element} The rendered PackagePrice component.
 */
export function Price({ pkg }: PriceProps) {
  const { period } = usePackageStyles(pkg)

  return (
    <p className="flex items-baseline gap-1">
      <span className="font-display text-5xl font-medium tracking-tight md:text-6xl">
        {pkg.price}
      </span>
      <span className={period}>{pkg.period}</span>
    </p>
  )
}