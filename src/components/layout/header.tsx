"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { phoneHref, site } from "@/config/site";
import { Wordmark } from "@/components/demo/company";
import { ValueLink } from "@/components/ui/value-link";
import { Menu } from "./menu";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="top">
      <div className="w">
        <Link href="/" className="mr-auto min-w-0">
          <Wordmark />
          <span className="sr-only">, home</span>
        </Link>
        <nav aria-label="Main" className="links">
          {site.nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={
                pathname === l.href
                  ? "page"
                  : pathname.startsWith(`${l.href}/`)
                    ? "true"
                    : undefined
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={phoneHref} className="tel">
          {site.contact.phone}
        </a>
        <ValueLink />
        <Menu />
      </div>
    </header>
  );
}
