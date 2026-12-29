# Handover: demo business broker website by GMAX Digital Solutions

Handover is a **made-up** business brokerage in Fort Myers, Florida. This is a portfolio demo of a website
for Florida business brokers, built so it can become a real one by editing a few files.

> **All content is sample data.** The company, people, businesses, prices and contact details are invented,
> and the photos are from Unsplash. The footer says so, and search engines are kept out.

## The idea

An owner thinking about selling wants three answers: what's it worth, will people find out, and who am I
dealing with? Every page answers those in plain words and ends with a phone number or a short form.

- **Real owners in their own shops.** No handshakes, suits or charts.
- **Big, clear type.** Easy to read for somebody close to retirement.
- **No tricks.** Nothing moves unless you press it.

## Run it

You need [Node.js](https://nodejs.org) 22 or newer.

**Windows:** double-click `start.cmd`. It installs what's needed the first time, then opens
the site at <http://localhost:3100>.

**Any computer:**

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. If another project is using that port, the terminal
shows the address it chose instead.

## Make it a client's

See [CUSTOMIZE.md](CUSTOMIZE.md). In short:

| To change                                 | Edit                      |
| ----------------------------------------- | ------------------------- |
| Name, phone, email, license, towns, hours | `src/config/site.ts`      |
| The businesses for sale                   | `src/content/listings.ts` |
| Colors                                    | `src/config/palettes.ts`  |
| Photos                                    | `src/config/images.ts`    |
| The wording of every page and the form    | `src/content/*.ts`        |

## What's in it

- **Home, Sell a business, Buy a business, About, Contact and Privacy.**
- **A page for every business for sale**, made from `listings.ts`, with its own form.
- **A filter** by type and price.
- **One form**, used everywhere. The last question changes with what the person wants. On a live site
  each request arrives as an email.
- **Call and valuation buttons** that stay at the bottom of a phone's screen.

## The "Make it yours" panel

While `DEMO_MODE` is on, visitors can type their business name and city and switch colors. It changes
only what they see. You can send someone a ready-made version:

```text
https://your-demo-address/?company=Bay+Brokers&city=Sarasota&palette=green
```

`palette` is `blue`, `green`, `red` or `slate`.

## Stack

Next.js 16 (App Router, Server Actions), React 19, TypeScript, Tailwind CSS 4, GSAP and Lenis for smooth
scroll, Zod, and Resend for optional email. Vitest and ESLint for checks. There is no database.

| Command             | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Runs the site while you edit                       |
| `npm test`          | Checks colors, photos, the businesses and the form |
| `npm run typecheck` | Catches mistakes in the config and content files   |
| `npm run lint`      | Code checks                                        |
| `npm run build`     | Builds the live version                            |

## Credits

See [CREDITS.md](CREDITS.md).
