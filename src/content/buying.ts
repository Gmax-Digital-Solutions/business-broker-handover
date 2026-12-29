import type { Kind } from "./listings";

export const buying = {
  description:
    "Businesses for sale across Southwest Florida, with prices and yearly profit, and how buying one works.",
  title: "Buy a business that’s already up and running.",
  text: "Customers, staff and income from the first day. We’ll show you the real numbers and help you make a sensible offer.",
  browse: "See businesses for sale",
  ask: "Tell us what you want",
  list: {
    title: "Businesses for sale",
    kind: "Type of business",
    kinds: [
      { id: "food", label: "Food and drink" },
      { id: "services", label: "Services" },
      { id: "shop", label: "Shops" },
    ] satisfies { id: Kind; label: string }[],
    allKinds: "All types",
    price: "Asking price",
    prices: [250_000, 400_000, 650_000],
    anyPrice: "Any price",
    none: {
      title: "Nothing like that right now",
      text: "Tell us what you’re looking for and we’ll call you when one comes in.",
    },
  },
  steps: {
    title: "How buying works",
    items: [
      { title: "Pick a few", text: "Tell us which ones interest you, and what you can spend." },
      {
        title: "See the details",
        text: "Sign a confidentiality agreement and we’ll share the name and the numbers.",
      },
      {
        title: "Meet the owner",
        text: "Visit, ask questions and check the books with your accountant.",
      },
      {
        title: "Make an offer",
        text: "We’ll help both sides agree on a price and a handover plan.",
      },
    ],
  },
  first: {
    title: "First time buying? That’s fine.",
    text: "You don’t need to have run a business before. You do need to know what you’re getting into.",
    items: [
      "We’ll explain the numbers in plain English",
      "We can point you to lenders who work with small businesses",
      "Most owners stay on for a while to show you the ropes",
      "We’ll tell you if we think one isn’t right for you",
    ],
  },
  band: {
    title: "Not seeing the right one?",
    text: "Some businesses sell before they’re advertised. Tell us what you want and we’ll call you first.",
  },
  /** The page for one business. */
  page: {
    back: "Back to all businesses",
    price: "Asking price",
    profit: "Yearly profit",
    sales: "Yearly sales",
    about: "About the business",
    details: "The details",
    included: "What you’d get",
    askTitle: "Interested in this one?",
    askText:
      "Leave your number and Claire will call you. We share the name and full accounts once you’ve signed a confidentiality agreement.",
    more: "You might also like",
  },
};
