/** The form, wherever it appears. */
export const form = {
  /** Beside it, on the home and selling pages. */
  title: "Find out what your business is worth.",
  text: "Send us a few details and Claire will call you back. It’s free, private and there’s no obligation.",
  name: "Your name",
  phone: "Phone number",
  want: "I want to",
  wants: [
    { id: "sell", label: "Sell my business" },
    { id: "buy", label: "Buy a business" },
    { id: "ask", label: "Just ask a question" },
  ],
  /** The last question depends on what they want. */
  note: {
    sell: { label: "What kind of business is it?", example: "Café, salon, repair shop…" },
    buy: { label: "What are you looking for?", example: "A café, up to $300,000" },
    ask: { label: "What would you like to know?", example: "" },
    listing: { label: "Anything you’d like to ask? (optional)", example: "" },
  },
  buttons: { value: "Get my free valuation", contact: "Send", listing: "Ask about this business" },
  sending: "Sending…",
  small: "We never share your details.",
  problems: {
    name: "Please tell us your name.",
    phone: "Please check the phone number. We need all 10 digits.",
    note: "Please keep this under 500 characters.",
  },
  done: {
    title: "Thanks. We’ve got it.",
    live: "Claire will call you back. If you’d rather not wait, call {phone}.",
    demo: "On a live site, Claire would now have your number. This is a sample, so nothing was sent.",
  },
} as const;
export type WantId = (typeof form.wants)[number]["id"];
