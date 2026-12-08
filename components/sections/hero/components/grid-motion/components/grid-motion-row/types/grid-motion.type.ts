import { ImageItem } from "@/lib/content"
import { GridMotionRowConfig } from "../../../types"

/**
 * GridMotionRowProps interface defines the props for the GridMotionRow component.
 * @property {GridMotionRowConfig} row - The row configuration (id, direction, duration).
 * @property {ImageItem[]} track - The (rotated and duplicated) images to render in this row.
 * @property {boolean | null} reduceMotion - Whether the user prefers reduced motion; disables animation when `true`.
 */
export interface GridMotionRowProps {
  row: GridMotionRowConfig
  track: ImageItem[]
  reduceMotion: boolean | null
}