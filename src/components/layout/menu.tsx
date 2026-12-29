"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { site } from "@/config/site";
import { ValueLink } from "@/components/ui/value-link";

/** The menu on phones and tablets. It closes when you pick something, press Escape or tap away. */
export function Menu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };

  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (e.target instanceof Node && !ref.current?.contains(e.target)) close();
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, []);

  return (
    <details
      ref={ref}
      className="menu"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !ref.current?.open) return;
        close();
        ref.current.querySelector("summary")?.focus();
      }}
    >
      <summary>Menu</summary>
      <nav aria-label="Menu">
        {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
          <Link key={l.href} href={l.href} onClick={close}>
            {l.label}
          </Link>
        ))}
        <ValueLink className="" onClick={close} />
      </nav>
    </details>
  );
}
