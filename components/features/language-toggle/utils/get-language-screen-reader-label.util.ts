import { LANGUAGE_SCREEN_READER_LABELS } from "../constants";

/** * Returns the screen reader label for a given language code.
 * If the code is not found in the predefined labels, it returns a default label with the code.
 *
 * @param {string} code - The language code for which to get the screen reader label.
 * @returns {string} The screen reader label corresponding to the language code.
 */
export function getLanguageScreenReaderLabel(code: string) {
  return LANGUAGE_SCREEN_READER_LABELS[code] ?? ` — ${code}`
}