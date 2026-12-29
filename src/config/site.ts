import type { PaletteId } from "./palettes";

/**
 * START HERE. Everything that changes from one broker to the next.
 * The businesses for sale are in src/content/listings.ts, the wording of each page is in
 * src/content, photos are in src/config/images.ts and colors in src/config/palettes.ts.
 */
export const site = {
  /** The logo is the name, set in the headline typeface. There's nothing to redraw. */
  name: "Handover",
  description:
    "Business brokers in Fort Myers. We help owners across Southwest Florida sell to the right buyer, at a fair price.",
  palette: "blue" as PaletteId,

  /** Gliding mouse-wheel scroll. Set to false for the browser's own. */
  smoothScroll: true,

  /* Sample contact details. The 555-01xx numbers are reserved for fiction. */
  contact: {
    phone: "(239) 555-0142",
    email: "hello@handover.example",
    street: "[Street address]",
    city: "Fort Myers",
    state: "FL",
    hours: ["Monday to Friday, 9 to 5.", "Evenings by appointment."],
    /** Shown in the footer. Business brokers in Florida need a real estate license. */
    license: "Licensed real estate broker, [license number]",
  },

  /** The person who answers the phone. */
  broker: { name: "Claire Dawson", first: "Claire" },

  /** Where you work. Follows "across", and "All over". */
  region: "Southwest Florida",
  towns: [
    "Fort Myers",
    "Fort Myers Beach",
    "Cape Coral",
    "Estero",
    "Bonita Springs",
    "Naples",
    "Lehigh Acres",
    "Punta Gorda",
    "Sanibel",
  ],

  /** The main button. */
  valuation: "Get a free valuation",

  /** Shown across the top of the page. */
  nav: [
    { label: "Sell a business", href: "/selling" },
    { label: "Buy a business", href: "/buying" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  /** Who built it. Used by the demo notes and the "Make it yours" panel. */
  agency: { name: "GMAX Digital Solutions", short: "GMAX", url: "https://gmaxdigitals.com" },
};

export const phoneHref = `tel:+1${site.contact.phone.replace(/\D/g, "")}`;
