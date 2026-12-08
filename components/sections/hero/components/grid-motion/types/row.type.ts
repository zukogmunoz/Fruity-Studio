/**
 * GridMotionRowConfig interface defines the configuration for a single animated row in the grid motion component.
 * @property {string} id - Unique identifier for the row.
 * @property {1 | -1} direction - Animation direction (`1` forward, `-1` reverse).
 * @property {number} duration - Animation duration in seconds.
 */
export interface GridMotionRowConfig {
  id: string
  direction: 1 | -1
  duration: number
}