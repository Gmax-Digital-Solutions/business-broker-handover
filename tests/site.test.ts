import { existsSync, readdirSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { images } from "@/config/images";
import { palettes, type Palette } from "@/config/palettes";
import { site } from "@/config/site";
import { buying } from "@/content/buying";
import { listings } from "@/content/listings";
import { readTrial } from "@/components/demo/store";
import { isPhone } from "@/lib/checks";
import { contrast, rgb } from "@/lib/color";
import { askSchema } from "@/lib/forms";
import { inWords, matching, others, usd } from "@/lib/listings";

const sets = Object.values(palettes).map((p: Palette) => [p.label, p] as const);
const on = (a: string, b: string) => contrast(rgb(a), rgb(b));

describe("colors", () => {
  it.each(sets)("%s: words can be read everywhere", (_, p) => {
    for (const back of ["#FFFFFF", p.soft])
      for (const color of [p.deep, p.main, p.ink, p.text])
        expect(on(color, back)).toBeGreaterThanOrEqual(4.5);
    for (const back of [p.deep, p.main, p.ink])
      expect(on("#FFFFFF", back)).toBeGreaterThanOrEqual(4.5);
    expect(on(p.bright, p.deep)).toBeGreaterThanOrEqual(4.5);
  });
});

describe("photos", () => {
  it.each(Object.entries(images))("%s is there, the right size and described", async (_, photo) => {
    const file = `public${photo.src}`;
    expect(existsSync(file)).toBe(true);
    const { width, height } = await sharp(file).metadata();
    expect([width, height]).toEqual([photo.width, photo.height]);
    expect(photo.alt.length).toBeGreaterThan(10);
  });
  it("are all used and credited", () => {
    const credits = readFileSync("CREDITS.md", "utf8");
    const used = Object.values(images).map((i) => i.src.replace("/images/", ""));
    expect(readdirSync("public/images").sort()).toEqual([...used].sort());
    for (const file of used) expect(credits).toContain(`\`${file}\``);
  });
});

describe("businesses for sale", () => {
  it("each have their own web address", () => {
    const slugs = listings.map((l) => l.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9-]+$/);
  });
  it.each(listings.map((l) => [l.slug, l] as const))("%s adds up", (_, l) => {
    expect(l.profit).toBeLessThan(l.sales);
    expect(l.photos.length).toBeGreaterThan(0);
    expect(l.photos.length).toBeLessThanOrEqual(3);
    expect(buying.list.kinds.some((k) => k.id === l.kind)).toBe(true);
  });
  it("can be narrowed down", () => {
    expect(matching(listings, "", 0)).toEqual(listings);
    const food = matching(listings, "food", 250_000);
    expect(food.every((l) => l.kind === "food" && l.price <= 250_000)).toBe(true);
    expect(matching(listings, "", 1)).toEqual([]);
  });
  it("suggests others, but never the same one", () => {
    for (const l of listings) {
      const more = others(listings, l.slug).map((o) => o.slug);
      expect(more).not.toContain(l.slug);
      expect(new Set(more).size).toBe(Math.min(3, listings.length - 1));
    }
  });
  it("writes numbers the way people read them", () => {
    expect(usd(620_000)).toBe("$620,000");
    expect([inWords(6), inWords(14)]).toEqual(["six", "14"]);
  });
});

describe("the form", () => {
  const good = { name: "Maya Cole", phone: "(239) 555-0123", want: "sell", note: "" } as const;
  it("takes a good one, with or without a business", () => {
    expect(askSchema.safeParse(good).success).toBe(true);
    expect(askSchema.safeParse({ ...good, listing: listings[0].slug }).success).toBe(true);
  });
  it.each([
    ["name", " "],
    ["phone", "555-0123"],
    ["want", "haggle"],
    ["note", "a".repeat(501)],
    ["listing", "the-moon"],
  ])("turns down a bad %s", (field, value) => {
    const result = askSchema.safeParse({ ...good, [field]: value });
    expect(result.success).toBe(false);
    expect(result.error!.issues[0].path[0]).toBe(field);
  });
  it("knows a phone number", () => {
    expect(isPhone("+1 239 555 0123")).toBe(true);
    expect(isPhone("call me at 2395550123")).toBe(false);
  });
});

describe("the Make it yours panel", () => {
  it("only takes what it knows", () => {
    expect(readTrial({ company: "  Bay   Brokers ", city: 4, palette: "neon" })).toEqual({
      company: "Bay Brokers ",
      city: "",
      palette: site.palette,
    });
  });
});
