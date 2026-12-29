"use client";

import { usePathname } from "next/navigation";
import { phoneHref } from "@/config/site";
import { ValueLink } from "@/components/ui/value-link";

/** The two buttons that stay at the bottom of a phone's screen. */
export function CallBar() {
  const business = usePathname().startsWith("/buying/");
  return (
    <div className="call">
      <a href={phoneHref} className="btn btn-line">
        Call us
      </a>
      {business ? (
        <a href="#ask" className="btn">
          Ask about this one
        </a>
      ) : (
        <ValueLink>Free valuation</ValueLink>
      )}
    </div>
  );
}
