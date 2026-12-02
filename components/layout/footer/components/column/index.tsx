import { Heading } from "../heading";
import { ColumnProps } from "./types";

/**
 * Renders a footer column with a heading and content.
 * Wraps the provided title in a FooterHeading and renders the children below it.
 * @param {FooterColumnProps} props - The properties for the footer column component.
 * @param {string} props.title - The title text displayed at the top of the column.
 * @param {React.ReactNode} props.children - The content rendered inside the column.
 * @returns {JSX.Element} A div containing the column heading and content.
 */
export function Column({ title, children }: ColumnProps) {
  return (
    <div>
      <Heading>{title}</Heading>
      {children}
    </div>
  )
}