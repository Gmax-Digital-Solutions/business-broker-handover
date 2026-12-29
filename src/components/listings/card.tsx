import Link from "next/link";
import { buying } from "@/content/buying";
import type { Listing } from "@/content/listings";
import { usd } from "@/lib/listings";
import { Photo } from "@/components/ui/photo";

/** One business for sale, in a row of three. */
export function Card({ listing: l }: { listing: Listing }) {
  return (
    <article className="card">
      <Photo photo={l.photos[0]} sizes="(width < 600px) 100vw, (width <= 900px) 42vw, 400px" />
      <div>
        <h3>{l.name}</h3>
        <p>
          {l.town}. {l.note}
        </p>
        <dl>
          <div>
            <dt>{buying.page.price}</dt>
            <dd>{usd(l.price)}</dd>
          </div>
          <div>
            <dt>{buying.page.profit}</dt>
            <dd>{usd(l.profit)}</dd>
          </div>
        </dl>
        <Link href={`/buying/${l.slug}`} className="btn btn-line">
          See details
          <span className="sr-only">
            , {l.name} in {l.town}
          </span>
        </Link>
      </div>
    </article>
  );
}
