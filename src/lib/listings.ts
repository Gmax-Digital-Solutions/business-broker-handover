import type { Kind, Listing } from "@/content/listings";

export const usd = (amount: number) => `$${amount.toLocaleString("en-US")}`;

/** What fits the two filters. `most` is the highest price, and 0 is any price. */
export const matching = (list: Listing[], kind: Kind | "", most: number) =>
  list.filter((l) => (!kind || l.kind === kind) && (!most || l.price <= most));

/** Three others to look at, starting with the next one along. */
export function others(list: Listing[], slug: string, count = 3) {
  const at = list.findIndex((l) => l.slug === slug);
  return [...list.slice(at + 1), ...list.slice(0, at)].slice(0, count);
}

const small = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
/** "six", and "14" once it stops being a small number. */
export const inWords = (n: number) => small[n] ?? String(n);
