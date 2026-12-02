/**
 * Represents the properties for a column component.
 * @property {string} title - The title text displayed at the top of the column.
 * @property {React.ReactNode} children - The content rendered inside the column.
 */
export interface ColumnProps {
  title: string
  children: React.ReactNode
}