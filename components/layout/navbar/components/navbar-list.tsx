import { Link } from "@/components/ui";

/**
 * Desktop navigation list.
 *
 * Renders the nav links from the translation object as pill-styled links,
 * visible only on large screens (`lg:flex`).
 *
 * @param {{ nav: { links: Array<{ href: string; label: string }> } }} t
 * Translation object containing the nav links (href and label).
 * @returns {JSX.Element} The rendered navigation list.
 *
 * @example
 * ```tsx
 * <NavbarList t={t} />
 * ```
 */
export const NavbarList = (t: {
  nav: {
    links: Array<{ href: string; label: string }>;
  };
}) => {
  return (
    <ul className="hidden items-center gap-1 rounded-full px-3 py-2 lg:flex bg-[#000000]">
      {t.nav.links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="block rounded-full px-4 py-2 text-sm font-semibold uppercase text-surface-foreground transition hover:bg-white/15"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
};
