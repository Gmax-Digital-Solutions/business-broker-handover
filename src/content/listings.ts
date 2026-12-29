import type { ImageKey } from "@/config/images";

/**
 * The businesses for sale, in the order they're shown. The first three are on the home page.
 * Each one gets its own page at /buying/<slug>. To add one, copy a block. When it's sold, delete it.
 *
 * Never put the business's real name, street or anything that gives it away in here.
 */
export type Kind = "food" | "services" | "shop";
export type Listing = {
  /** The end of the web address. Small letters and dashes only. */
  slug: string;
  name: string;
  town: string;
  kind: Kind;
  /** A few words on the card, after the town. */
  note: string;
  /** In dollars. Profit is what's left for the owner in a normal year. */
  price: number;
  profit: number;
  sales: number;
  /** One to three photos. The first is the big one. */
  photos: ImageKey[];
  intro: string;
  about: string;
  details: { label: string; value: string }[];
  included: string[];
};

export const listings: Listing[] = [
  {
    slug: "garden-center-bonita-springs",
    name: "Garden center",
    town: "Bonita Springs",
    kind: "shop",
    note: "Open 20 years.",
    price: 620_000,
    profit: 198_000,
    sales: 840_000,
    photos: ["garden", "gardenPath", "gardenTrays"],
    intro:
      "A well-loved plant nursery on two acres, open for 20 years. The owners are retiring and would like to see it stay a garden center.",
    about:
      "It sells plants, pots and soil to homeowners, and supplies a dozen local landscapers. Weekends are busiest, from October to May. A manager runs most days, and three of the nine staff have been there over ten years.",
    details: [
      { label: "Property", value: "Leased until 2033, $6,200 a month" },
      { label: "Staff", value: "9, including a manager" },
      { label: "Opening hours", value: "Monday to Saturday, 8 to 5" },
      { label: "Stock", value: "About $65,000, included in the price" },
      { label: "Handover", value: "Owners will stay for up to six months" },
    ],
    included: [
      "Four greenhouses and a covered sales area",
      "Two delivery trucks and all equipment",
      "Name, website and customer list",
      "Agreements with 12 landscapers",
    ],
  },
  {
    slug: "bakery-cape-coral",
    name: "Bakery",
    town: "Cape Coral",
    kind: "food",
    note: "Open 14 years.",
    price: 385_000,
    profit: 142_000,
    sales: 610_000,
    photos: ["bakery"],
    intro:
      "A neighborhood bakery with a line out the door on Saturdays. The owner has baked there for 14 years and is ready for later mornings.",
    about:
      "Most sales are bread, pastries and coffee over the counter. The rest comes from six restaurants that order bread every day. The head baker has been there eight years and knows every recipe.",
    details: [
      { label: "Property", value: "Leased until 2031, $4,100 a month" },
      { label: "Staff", value: "7, including the head baker" },
      { label: "Opening hours", value: "Tuesday to Sunday, 7 to 2" },
      { label: "Stock", value: "About $8,000, included in the price" },
      { label: "Handover", value: "Owner will stay for three months" },
    ],
    included: [
      "Two deck ovens, mixers and cold storage",
      "All the recipes, written down",
      "Name, website and social media pages",
      "Orders from six restaurants",
    ],
  },
  {
    slug: "coin-laundry-fort-myers",
    name: "Coin laundry",
    town: "Fort Myers",
    kind: "services",
    note: "Newer machines.",
    price: 260_000,
    profit: 88_000,
    sales: 214_000,
    photos: ["laundry"],
    intro:
      "A clean, simple laundry in a busy strip mall. It needs a few hours a week from its owner, and most of the machines are under four years old.",
    about:
      "Customers pay with coins or a card. Many live in the apartments next door and come every week. One part-time attendant cleans, folds and looks after the wash-and-fold orders.",
    details: [
      { label: "Property", value: "Leased until 2032, $3,400 a month" },
      { label: "Staff", value: "1 part-time attendant" },
      { label: "Opening hours", value: "Every day, 6 am to 10 pm" },
      { label: "Machines", value: "24 washers and 22 dryers" },
      { label: "Handover", value: "Owner will stay for one month" },
    ],
    included: [
      "All 46 machines, with service records",
      "Card payment system and change machine",
      "Wash-and-fold customers",
      "Security cameras you can check from home",
    ],
  },
  {
    slug: "auto-repair-shop-naples",
    name: "Auto repair shop",
    town: "Naples",
    kind: "services",
    note: "Three bays, full team.",
    price: 540_000,
    profit: 205_000,
    sales: 980_000,
    photos: ["garage"],
    intro:
      "A trusted three-bay shop with more work than it can fit in. The owner runs the front desk, not the wrenches, so you don’t need to be a mechanic.",
    about:
      "It does brakes, air conditioning, engines and state-to-state checkups for snowbirds. About a third of the work comes from local companies with vans and trucks. The lead mechanic would like to stay.",
    details: [
      { label: "Property", value: "Leased until 2034, $7,500 a month" },
      { label: "Staff", value: "6, including 4 mechanics" },
      { label: "Opening hours", value: "Monday to Friday, 8 to 6" },
      { label: "Parts in stock", value: "About $22,000, included in the price" },
      { label: "Handover", value: "Owner will stay for three months" },
    ],
    included: [
      "Three lifts and all diagnostic equipment",
      "Name, phone number and website",
      "Customer records going back nine years",
      "Service agreements with local fleets",
    ],
  },
  {
    slug: "hair-salon-estero",
    name: "Hair salon",
    town: "Estero",
    kind: "services",
    note: "Eight chairs, busy all week.",
    price: 145_000,
    profit: 61_000,
    sales: 290_000,
    photos: ["salon"],
    intro:
      "A bright eight-chair salon with regulars who book weeks ahead. The owner is moving to be closer to her grandchildren.",
    about:
      "Five stylists are on staff and two rent their chairs. The front desk is covered six days a week, so the owner doesn’t need to cut hair. Color is the biggest part of the business.",
    details: [
      { label: "Property", value: "Leased until 2030, $3,900 a month" },
      { label: "Staff", value: "6, and 2 who rent a chair" },
      { label: "Opening hours", value: "Tuesday to Saturday, 9 to 7" },
      { label: "Products", value: "About $9,000, included in the price" },
      { label: "Handover", value: "Owner will stay for two months" },
    ],
    included: [
      "Eight stations and three shampoo bowls",
      "Online booking, already set up",
      "Name, website and customer list",
      "Retail shelves and all products",
    ],
  },
  {
    slug: "coffee-shop-fort-myers",
    name: "Coffee shop",
    town: "Fort Myers",
    kind: "food",
    note: "New kitchen, long lease.",
    price: 210_000,
    profit: 74_000,
    sales: 365_000,
    photos: ["cafe"],
    intro:
      "A good-looking corner coffee shop near downtown offices, refitted two years ago. A nice size for a first business.",
    about:
      "Mornings are busiest, with office workers on weekdays and families on Saturdays. Breakfast and lunch are made in the shop. Two shift leads open and close without the owner.",
    details: [
      { label: "Property", value: "Leased until 2035, $3,700 a month" },
      { label: "Staff", value: "6, including 2 shift leads" },
      { label: "Opening hours", value: "Monday to Saturday, 7 to 4" },
      { label: "Stock", value: "About $5,000, included in the price" },
      { label: "Handover", value: "Owner will stay for two months" },
    ],
    included: [
      "Espresso machine, grinders and full kitchen",
      "All furniture and fittings",
      "Name, menu and loyalty app",
      "Catering customers in nearby offices",
    ],
  },
];
