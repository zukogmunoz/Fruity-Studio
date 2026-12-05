import { NameProps } from "./types";
import { Heading } from '@/components/ui';

/** * @file index.tsx
 * @description This file contains the implementation of the Name component.
 * @param {NameProps} props - The props for the Name component.
 * @param {string} props.name - The name to be displayed in the component.
 * @returns {JSX.Element} The rendered Name component.
 */
export function Name({ name }: NameProps) {
  return (
    <Heading
      as="h3"
      className="font-display text-3xl font-medium uppercase leading-none tracking-tight md:text-5xl group-hover:text-primary-foreground"
    >
      {name}
    </Heading>
  )
}