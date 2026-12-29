"use client";

import { Fragment } from "react";
import { phoneHref, site } from "@/config/site";
import { useTrial } from "./store";

/** The broker's name and city. In the demo, a visitor can swap in their own. */
function useNames() {
  const trial = useTrial();
  const city = trial.city.trim();
  return {
    company: trial.company.trim() || site.name,
    city: city || site.contact.city,
    region: city ? `the ${city} area` : site.region,
    renamed: !!trial.company.trim(),
  };
}

/**
 * A sentence from src/content with {company}, {city} and {region} filled in. {phone} and {email}
 * turn into links.
 */
export function Fill({ text }: { text: string }) {
  const { company, city, region } = useNames();
  const { phone, email } = site.contact;
  return text
    .replaceAll("{company}", company)
    .replaceAll("{city}", city)
    .replaceAll("{region}", region)
    .split(/(\{phone\}|\{email\})/)
    .map((part, i) => (
      <Fragment key={i}>
        {part === "{phone}" ? (
          <a href={phoneHref} className="link">
            {phone}
          </a>
        ) : part === "{email}" ? (
          <a href={`mailto:${email}`} className="link">
            {email}
          </a>
        ) : (
          part
        )}
      </Fragment>
    ));
}

/** The logo: the name, and what it is. */
export function Wordmark() {
  const { company, city } = useNames();
  return (
    <span className="logo block" data-long={company.length > 14 || undefined}>
      {company}
      <small>Business brokers, {city}</small>
    </span>
  );
}

export function DemoNote() {
  const { company, renamed } = useNames();
  const samples = "The people, businesses and prices are samples, and the photos are stock.";
  return renamed
    ? `Sample website by ${site.agency.name}, previewed as ${company}. ${samples}`
    : `Sample website by ${site.agency.name}. ${site.name} is a made-up brokerage. ${samples}`;
}
