/**
 * @file socials.constant.ts
 * @description This file contains constants used in the socials component.
 */

export const SOCIAL_LINK_TARGET = '_blank'
export const SOCIAL_LINK_REL = 'noopener noreferrer'

export const SOCIAL_FEED_IMAGE_CLASSES = [
  'size-full object-cover grayscale transition duration-500',
  'hover:scale-105 hover:grayscale-0',
].join(' ')

export const SOCIAL_ROW_CLASSES = [
  'group flex items-center justify-between gap-4 py-6',
  'transition-colors hover:bg-primary hover:text-primary-foreground md:px-4 md:py-8',
].join(' ')

export const SOCIAL_ARROW_CLASSES = [
  'size-8 shrink-0 transition group-hover:rotate-45 md:size-10',
].join(' ')

export const SOCIAL_FEED_COLUMNS = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
