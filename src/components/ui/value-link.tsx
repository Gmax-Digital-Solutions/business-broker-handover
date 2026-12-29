"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";

/** These pages have the form on them, so the button only has to scroll. */
const withForm = ["/", "/selling", "/contact"];

/** The "Get a free valuation" button. */
export function ValueLink({
  children = site.valuation,
  className = "btn",
  onClick,
}: {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const here = withForm.includes(usePathname());
  return (
    <Link href={here ? "#valuation" : "/contact"} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}
