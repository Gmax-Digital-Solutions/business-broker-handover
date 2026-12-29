/**
 * Every photo on the site. To swap one, put the new file in public/images and change `src`, `width`
 * and `height`, then update `alt` to describe what is in it. Credits are in CREDITS.md.
 */
export type SitePhoto = { src: string; alt: string; width: number; height: number };

export const images = {
  /** The first thing people see: an owner in their own place, looking at the camera. */
  potter: {
    src: "/images/potter.jpg",
    alt: "An older potter with a white beard, standing at the bench in his pottery workshop",
    width: 1400,
    height: 1300,
  },
  /** The same owner, closer. */
  potterClose: {
    src: "/images/potter-close.jpg",
    alt: "The potter smiling, close up, in front of his shelves",
    width: 1400,
    height: 1000,
  },
  /** For sellers: what comes after. */
  beach: {
    src: "/images/beach.jpg",
    alt: "An older couple walking hand in hand along the beach",
    width: 1300,
    height: 740,
  },
  /** For buyers: a new owner in their own place. */
  buyer: {
    src: "/images/buyer.jpg",
    alt: "A young woman in an apron, arms folded, in her own café",
    width: 1300,
    height: 740,
  },
  /** The broker. Use a real one, at their own desk. */
  claire: {
    src: "/images/claire.jpg",
    alt: "Claire Dawson at her desk, smiling, with a laptop and a notebook",
    width: 1300,
    height: 1240,
  },
  meeting: {
    src: "/images/meeting.jpg",
    alt: "A business owner talking with an adviser across a table",
    width: 1400,
    height: 1200,
  },
  couple: {
    src: "/images/couple.jpg",
    alt: "A couple in aprons, smiling behind the counter of their café",
    width: 1560,
    height: 1200,
  },
  greenhouse: {
    src: "/images/greenhouse.jpg",
    alt: "A young couple in aprons among the plants in their greenhouse",
    width: 1300,
    height: 740,
  },
  /** Runs edge to edge on the About page. */
  town: {
    src: "/images/town.jpg",
    alt: "Palm trees and shops along a sunny street at Fort Myers Beach",
    width: 1800,
    height: 1000,
  },
  /** The businesses for sale. */
  garden: {
    src: "/images/garden.jpg",
    alt: "Flowers and hanging baskets in a garden center greenhouse",
    width: 1700,
    height: 1200,
  },
  gardenPath: {
    src: "/images/garden-path.jpg",
    alt: "A brick path between long tables of potted plants",
    width: 1000,
    height: 740,
  },
  gardenTrays: {
    src: "/images/garden-trays.jpg",
    alt: "Trays of pink and purple petunias on a wooden table",
    width: 1000,
    height: 740,
  },
  bakery: {
    src: "/images/bakery.jpg",
    alt: "Fresh loaves on a bakery counter",
    width: 2000,
    height: 1480,
  },
  laundry: {
    src: "/images/laundry.jpg",
    alt: "A row of washing machines in a coin laundry",
    width: 2000,
    height: 1480,
  },
  garage: {
    src: "/images/garage.jpg",
    alt: "A car on a lift in an auto repair shop",
    width: 2000,
    height: 1480,
  },
  salon: {
    src: "/images/salon.jpg",
    alt: "A bright hair salon with a row of leather chairs",
    width: 2000,
    height: 1480,
  },
  cafe: {
    src: "/images/cafe.jpg",
    alt: "A coffee shop counter under a row of shelves",
    width: 1500,
    height: 1110,
  },
} satisfies Record<string, SitePhoto>;

export type ImageKey = keyof typeof images;
