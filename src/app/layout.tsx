import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds } from "@/config/palettes";
import { site } from "@/config/site";
import { TRIAL_KEY } from "@/config/trial";
import { Studio } from "@/components/demo/studio";
import { CallBar } from "@/components/layout/call-bar";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/* To change the typeface, put its .woff2 file in src/fonts and point to it here. */
const host = localFont({
  src: "../fonts/HostGrotesk-Variable.woff2",
  weight: "300 800",
  variable: "--font-host",
  display: "swap",
});

const { contact } = site;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name}, business brokers in ${contact.city}, ${contact.state}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: [images.potter.src] },
  // A made-up brokerage must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

/* Puts a visitor's own colors there from the start. Demo only. */
const early = `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("${TRIAL_KEY}")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)document.documentElement.dataset.palette=p}catch(e){}`;

/* Tells Google who this is, where and how to call. Live sites only. */
const business = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  description: site.description,
  url: siteUrl,
  image: `${siteUrl}${images.potter.src}`,
  telephone: contact.phone,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.street,
    addressLocality: contact.city,
    addressRegion: contact.state,
    addressCountry: "US",
  },
  areaServed: site.towns,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-demo={isDemo ? "" : undefined}
      className={host.variable}
      suppressHydrationWarning
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        {isDemo ? (
          <script dangerouslySetInnerHTML={{ __html: early }} />
        ) : (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
          />
        )}
      </head>
      <body>
        <a href="#main" className="btn absolute top-2 left-2 z-50 not-focus:sr-only">
          Skip to the page
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CallBar />
        {isDemo && <Studio />}
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
