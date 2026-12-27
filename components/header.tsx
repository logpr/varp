"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme-toggle";
import { BACK } from "@/components/transitions";
import { SITE_NAME } from "@/lib/site";

const PAGES = [
  { label: "Work", href: "/work" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
];

/* The same on every page, so it holds still while the content changes. */
export function Header() {
  const pathname = usePathname() ?? "/";

  return (
    <header className="mb-14 flex items-center justify-between gap-4 font-medium sm:mb-20">
      <Link href="/" transitionTypes={BACK}>
        {SITE_NAME}
      </Link>
      <nav aria-label="Main" className="flex items-center gap-4 sm:gap-7">
        {PAGES.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="nav-link"
            aria-current={
              pathname === page.href ? "page" : pathname.startsWith(`${page.href}/`) ? "true" : undefined
            }
          >
            {page.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
