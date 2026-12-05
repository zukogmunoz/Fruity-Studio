import { DescriptionProps } from "./types";

/** * @file index.tsx
 * @description This file contains the implementation of the Description component.
 * @param {DescriptionProps} props - The props for the Description component.
 * @param {string} props.description - The description to be displayed in the component.
 * @returns {JSX.Element} The rendered Description component.
 */
export function Description({ description }: DescriptionProps) {
  return (
    <p className="max-w-md text-lg leading-relaxed text-ink/70 group-hover:text-primary-foreground">
      {description}
    </p>
  )
}