# Customizing this site for a broker

Work down this list. Save a file and the running site updates by itself.

## 1. The business (`src/config/site.ts`)

Name, phone, email, address, license, hours, towns and menu links. There's no logo to redraw: the name is
set in the headline typeface. If the client has a logo, swap it in at `Wordmark` in
`src/components/demo/company.tsx`.

## 2. The businesses for sale (`src/content/listings.ts`)

Copy a block to add one, delete it when it's sold. Each gets its own page at `/buying/<slug>`, and the first
three are on the home page. `npm test` checks that nothing is missing.

**Never write the real name, street or anything that gives a business away.** That goes for photos too: check
signs, menus and uniforms.

## 3. Colors (`src/config/palettes.ts`)

Set `palette` in `site.ts` to `blue`, `green`, `red` or `slate`. For the client's own brand, copy a block,
rename it and change the values. `main` is the one for buttons and links, and `deep` is for headings and the
dark sections. Then run `npm test`. It fails if anything would be hard to read. The browser tab icon is
`src/app/icon.svg`.

## 4. Photos (`src/config/images.ts`)

Put the new file in `public/images`, change `src`, `width` and `height`, and describe the picture in `alt`.

- **`potter`** opens the site. Use a real owner in their own place, looking at the camera.
- **`claire`** has to be the actual broker.
- Photos at the top of a page keep their top edge when they're cropped, so leave a little room above heads.

## 5. The words (`src/content`)

One file for each page, and `form.ts` for the form. `{company}`, `{city}`, `{region}`, `{phone}` and `{email}`
are filled in for you. The broker's name is written out in the text, so search `src/content` for `Claire`.
Short sentences, no broker jargon, and always say what happens next.

## Before a real broker goes live

- [ ] Replace every sample: people, businesses, prices, phone number, address. Search `src` for `[`.
- [ ] Show the broker's license and brokerage name, and check Florida's current rules on business brokers and
      real estate advertising with the state (DBPR) and the client's lawyer.
- [ ] Have written permission from each owner before listing their business, and have them check the numbers.
- [ ] The client confirms every promise the site makes: no upfront fees, a free valuation, buyers sign a
      confidentiality agreement first and show they can pay, one person from start to finish, inquiries deleted
      after 12 months. Take out what isn't true.
- [ ] Have the client's accountant or lawyer read the answers about tax and fees.
- [ ] Use photos of the actual broker, and don't show a business that isn't for sale. See
      [CREDITS.md](CREDITS.md).
- [ ] A lawyer reads `src/content/privacy.ts`. Then remove the `sample` line.
- [ ] Set up email with [Resend](https://resend.com) using `.env.example`, then send yourself a request.
- [ ] Set `DEMO_MODE=false` and `NEXT_PUBLIC_SITE_URL` where the site is hosted. That removes the panel
      and demo notes, and lets search engines in.
- [ ] Update the allowed sites in `next.config.ts` (`frame-ancestors`).
