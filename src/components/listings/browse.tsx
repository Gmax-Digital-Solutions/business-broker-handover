"use client";

import { useState } from "react";
import Link from "next/link";
import { buying } from "@/content/buying";
import { listings, type Kind } from "@/content/listings";
import { matching, usd } from "@/lib/listings";
import { Card } from "./card";

/** Every business for sale, with two ways to narrow them down. */
export function Browse() {
  const [kind, setKind] = useState<Kind | "">("");
  const [most, setMost] = useState(0);
  const words = buying.list;
  const found = matching(listings, kind, most);

  return (
    <>
      <div className="narrow">
        <label>
          {words.kind}
          <select value={kind} onChange={(e) => setKind(e.target.value as Kind | "")}>
            <option value="">{words.allKinds}</option>
            {words.kinds.map((k) => (
              <option key={k.id} value={k.id}>
                {k.label}
              </option>
            ))}
          </select>
        </label>
        <label>
          {words.price}
          <select value={most} onChange={(e) => setMost(Number(e.target.value))}>
            <option value={0}>{words.anyPrice}</option>
            {words.prices.map((p) => (
              <option key={p} value={p}>
                Up to {usd(p)}
              </option>
            ))}
          </select>
        </label>
        <p role="status">
          {found.length} {found.length === 1 ? "business" : "businesses"}
        </p>
      </div>
      {found.length ? (
        <div className="cards">
          {found.map((l) => (
            <Card key={l.slug} listing={l} />
          ))}
        </div>
      ) : (
        <div className="none">
          <h3>{words.none.title}</h3>
          <p>{words.none.text}</p>
          <Link href="/contact?want=buy" className="btn">
            {buying.ask}
          </Link>
        </div>
      )}
    </>
  );
}
