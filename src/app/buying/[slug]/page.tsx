import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isDemo } from "@/config/env";
import { images } from "@/config/images";
import { phoneHref, site } from "@/config/site";
import { buying } from "@/content/buying";
import { form } from "@/content/form";
import { listings } from "@/content/listings";
import { inWords, others, usd } from "@/lib/listings";
import { Ask } from "@/components/forms/ask";
import { Card } from "@/components/listings/card";
import { Photo } from "@/components/ui/photo";
import { Ticks } from "@/components/ui/sections";

type Props = { params: Promise<{ slug: string }> };

/** Only the businesses in listings.ts have a page. Once one is sold, its page is gone. */
export const dynamicParams = false;
export const generateStaticParams = () => listings.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return listings.find((l) => l.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await find(params);
  if (!l) return {};
  return {
    title: `${l.name} for sale in ${l.town}`,
    description: `${l.intro} Asking price ${usd(l.price)}.`,
    openGraph: { images: [images[l.photos[0]].src] },
  };
}

export default async function Business({ params }: Props) {
  const l = await find(params);
  if (!l) notFound();
  const words = buying.page;
  return (
    <>
      <div className="w pt-3.5">
        <Link href="/buying#listings" className="back link">
          {words.back}
        </Link>
      </div>
      <div className="w">
        <div className="gallery">
          {l.photos.map((p, i) => (
            <Photo
              key={p}
              photo={p}
              first={i === 0}
              sizes={i === 0 ? "(width <= 900px) 100vw, 1180px" : "(width <= 900px) 50vw, 400px"}
            />
          ))}
        </div>
      </div>

      <section className="sec pt-12!">
        <div className="w detail">
          <div>
            <h1>
              {l.name}, {l.town}
            </h1>
            <p className="lead">{l.intro}</p>
            <dl className="money">
              {(["price", "profit", "sales"] as const).map((k) => (
                <div key={k}>
                  <dt>{words[k]}</dt>
                  <dd>{usd(l[k])}</dd>
                </div>
              ))}
            </dl>
            <h2>{words.about}</h2>
            <p className="mt-3.5 max-w-[62ch]">{l.about}</p>
            <h2>{words.details}</h2>
            <dl className="spec">
              {l.details.map((d) => (
                <div key={d.label}>
                  <dt>{d.label}</dt>
                  <dd>{d.value}</dd>
                </div>
              ))}
            </dl>
            <h2>{words.included}</h2>
            <Ticks items={l.included} />
          </div>
          <aside className="aside" id="ask" aria-label={words.askTitle}>
            <h2 className="mt-0! text-[24px]!">{words.askTitle}</h2>
            <p className="mt-2">{words.askText}</p>
            <Ask isDemo={isDemo} listing={l.slug} button={form.buttons.listing} />
            <p className="mt-3 text-[17px]">
              Or call{" "}
              <a href={phoneHref} className="link">
                {site.contact.phone}
              </a>
            </p>
          </aside>
        </div>
      </section>

      {listings.length > 1 && (
        <section className="sec soft">
          <div className="w">
            <div className="head">
              <h2>{words.more}</h2>
              <Link href="/buying#listings" className="btn btn-line">
                See all {inWords(listings.length)}
              </Link>
            </div>
            <div className="cards">
              {others(listings, l.slug).map((o) => (
                <Card key={o.slug} listing={o} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
