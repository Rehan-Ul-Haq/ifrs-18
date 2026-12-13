"use client";
// "use client" means this part runs in the browser, so it can see
// which page is open and highlight that link.

import Link from "next/link";
import { usePathname } from "next/navigation";

// The four pages in the menu. To rename a menu item, change its label here.
const pages = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const currentPath = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-title">
          IFRS 18 Readiness
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          <ul>
            {pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  aria-current={currentPath === page.href ? "page" : undefined}
                >
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
