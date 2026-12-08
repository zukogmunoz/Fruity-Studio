import { BuildPackageOptionsArgs, PackageOption } from "../types/contact.type";

/**
 * Combines the base packages with the web-development packages into a single
 * list of selectable options (the form renders both in one `<select>`).
 *
 * @param {BuildPackageOptionsArgs} args - The base and web-development package groups.
 * @returns {PackageOption[]} The merged list of package options.
 */
export function buildPackageOptions({
  packages,
  webPackages,
}: BuildPackageOptionsArgs): PackageOption[] {
  return [...packages, ...webPackages]
}