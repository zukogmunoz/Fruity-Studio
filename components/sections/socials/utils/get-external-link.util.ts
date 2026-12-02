import { SOCIAL_LINK_REL, SOCIAL_LINK_TARGET } from "../constants";

/**
 * @file socials.util.ts
 * @description This file contains utility functions used in the socials component.
 */

/**
 * Returns an object containing the target and rel attributes for external links.
 * @returns {Object} An object with target and rel properties for external links.
 */
export function getExternalLinkProps() {
  return {
    target: SOCIAL_LINK_TARGET,
    rel: SOCIAL_LINK_REL,
  } as const
}