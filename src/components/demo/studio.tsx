"use client";

import { useState, useSyncExternalStore } from "react";
import { colorsOf, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { resetTrial, setTrial, useTrial } from "./store";

const box =
  "mt-1 block h-12 w-full rounded-lg border-[1.5px] border-text bg-white px-3 text-[18px] text-ink placeholder:text-text";

/** Lets a visiting owner see the site with their own name and colors. Demo only. */
export function Studio() {
  const trial = useTrial();
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState("");
  /* On a phone the button waits until somebody scrolls, so it never covers the first screen. */
  const moved = useSyncExternalStore(
    (tell) => {
      window.addEventListener("scroll", tell, { passive: true });
      return () => window.removeEventListener("scroll", tell);
    },
    () => window.scrollY > 80,
    () => false,
  );

  async function share() {
    const url = new URL("/", window.location.origin);
    if (trial.company.trim()) url.searchParams.set("company", trial.company.trim());
    if (trial.city.trim()) url.searchParams.set("city", trial.city.trim());
    url.searchParams.set("palette", trial.palette);
    try {
      await navigator.clipboard.writeText(url.href);
      setLink("Link copied");
    } catch {
      setLink(url.href);
    }
  }

  if (!open)
    return (
      <button
        type="button"
        data-demo-banner=""
        data-quiet={!moved || undefined}
        onClick={() => setOpen(true)}
        className="fixed right-2 bottom-21 z-30 rounded-[10px] border-2 border-ink bg-white px-4 py-2.5 text-[15px] font-semibold text-ink transition-opacity hover:bg-ink hover:text-white max-wide:data-quiet:invisible max-wide:data-quiet:opacity-0 wide:top-1/2 wide:right-0 wide:bottom-auto wide:-translate-y-1/2 wide:rotate-180 wide:rounded-l-none wide:border-l-0 wide:px-1.5 wide:py-4 wide:[writing-mode:vertical-rl]"
      >
        <span className="max-wide:hidden">Demo site. </span>Make it yours
      </button>
    );

  return (
    <section
      aria-label="Make it yours"
      data-demo-banner=""
      data-lenis-prevent=""
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="fixed right-4 bottom-4 z-40 max-h-[calc(100dvh-32px)] w-[min(360px,calc(100vw-32px))] overflow-y-auto rounded-2xl border-2 border-ink bg-white p-5 text-[17px] text-ink"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-[26px]">See it as your business</h2>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="py-1.5 underline underline-offset-4"
        >
          Close
        </button>
      </div>
      <label className="mt-3 block font-semibold">
        Business name
        <input
          autoFocus
          type="text"
          maxLength={36}
          value={trial.company}
          placeholder={site.name}
          onChange={(e) => setTrial({ company: e.target.value })}
          className={box}
        />
      </label>
      <label className="mt-3 block font-semibold">
        City
        <input
          type="text"
          maxLength={28}
          value={trial.city}
          placeholder={site.contact.city}
          onChange={(e) => setTrial({ city: e.target.value })}
          className={box}
        />
      </label>
      <div role="group" aria-label="Colors" className="mt-4">
        <p className="font-semibold">Colors</p>
        <div className="mt-1.5 grid grid-cols-2 gap-2">
          {paletteIds.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={trial.palette === id}
              onClick={() => setTrial({ palette: id })}
              className="flex min-h-13 flex-col justify-center gap-1.5 rounded-lg border-2 border-ink px-2.5 py-2 text-left leading-tight font-semibold aria-pressed:bg-ink aria-pressed:text-white"
            >
              <span aria-hidden="true" className="flex w-full overflow-hidden rounded-sm">
                {Object.values(colorsOf(palettes[id])).map((color) => (
                  <span key={color} className="h-3 flex-1" style={{ background: color }} />
                ))}
              </span>
              {palettes[id].label}
            </button>
          ))}
        </div>
      </div>
      <a href={site.agency.url} target="_blank" rel="noopener" className="btn mt-5 w-full">
        Ask {site.agency.short} to build yours
      </a>
      <div className="mt-2 flex justify-between gap-4">
        <button type="button" onClick={share} className="py-2 underline underline-offset-4">
          Copy a link to this version
        </button>
        <button
          type="button"
          onClick={() => {
            resetTrial();
            setLink("");
          }}
          className="py-2 underline underline-offset-4"
        >
          Start over
        </button>
      </div>
      <p role="status" className="break-all">
        {link}
      </p>
    </section>
  );
}
