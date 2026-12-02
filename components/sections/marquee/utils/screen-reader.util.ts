/**
 * @fileoverview This file contains utility functions for the Marquee component.
 * The toScreenReaderText function takes an array of words and returns a string that is suitable for screen readers.
 * It joins the words with a comma and a space, creating a readable format for assistive technologies.
 * @param {string[]} words - An array of words to be converted into a screen reader-friendly string.
 * @returns {string} A string that represents the words in a format suitable for screen readers.
 */
export function toScreenReaderText(words: string[]) {
  return words.join(', ')
}