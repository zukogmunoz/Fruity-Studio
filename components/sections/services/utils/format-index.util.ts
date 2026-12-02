/**
 * Formats a given index by incrementing it by 1 and padding it with leading zeros to ensure a minimum length of 2 characters.
 * @param {number} index - The index to be formatted.
 * @returns {string} The formatted index as a string with leading zeros if necessary.
 */
export function formatIndex(index: number) {
  return String(index + 1).padStart(2, '0')
}
