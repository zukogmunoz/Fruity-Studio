import { CardProps } from './types'
import { getCardClasses } from '../../utils'
import { Header, Price, Features, Cta } from '../index'

/** * @file index.tsx
 * @description This file contains the implementation of the Card component.
 * @param {CardProps} props - The props for the Card component.
 * @param {ItemProps} props.pkg - The package item properties.
 * @param {string} props.featuredBadge - The text for the featured badge.
 * @param {string} props.cta - The call-to-action text.
 * @param {function} props.onSelect - The callback function to handle selection.
 * @returns {JSX.Element} The rendered Card component.
 */
export function Card({
  pkg,
  featuredBadge,
  cta,
  onSelect,
}: CardProps) {
  return (
      <article className={getCardClasses(pkg)}>
        <Header pkg={pkg} featuredBadge={featuredBadge} />
        <Price pkg={pkg} />
        <Features pkg={pkg} />
        <Cta pkg={pkg} cta={cta} onSelect={onSelect} />
      </article>
  )
}