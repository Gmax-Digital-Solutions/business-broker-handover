import Link from "next/link";
import { phoneHref } from "@/config/site";
import { home } from "@/content/home";
import { listings } from "@/content/listings";
import { inWords } from "@/lib/listings";
import { Fill } from "@/components/demo/company";
import { Valuation } from "@/components/forms/valuation";
import { Card } from "@/components/listings/card";
import { Photo } from "@/components/ui/photo";
import { Hero, Questions, Steps } from "@/components/ui/sections";
import { ValueLink } from "@/components/ui/value-link";

export default function Home() {
  const { sell, buy, broker } = home;
  return (
    <>
      <Hero title={home.title} text={home.text} photo="potter" home>
        <p className="acts">
          <ValueLink />
          <Link href="/buying" className="btn btn-line">
            {home.browse}
          </Link>
        </p>
        <p className="mt-4.5 text-[17px]">{home.small}</p>
      </Hero>

      <section className="promises" aria-label="What we promise">
        <ul className="w">
          {home.promises.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b>
              {p.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="sec">
        <div className="w paths">
          <div className="path">
            <Photo photo="beach" />
            <div>
              <h2>{sell.title}</h2>
              <p>{sell.text}</p>
              <Link href="/selling" className="btn">
                {sell.button}
              </Link>
            </div>
          </div>
          <div className="path">
            <Photo photo="buyer" />
            <div>
              <h2>{buy.title}</h2>
              <p>{buy.text}</p>
              <Link href="/buying" className="btn btn-line">
                {buy.button}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="w">
          <div className="head">
            <div>
              <h2>{home.listings.title}</h2>
              <p className="lead">{home.listings.text}</p>
            </div>
            {listings.length > 3 && (
              <Link href="/buying#listings" className="btn btn-line">
                See all {inWords(listings.length)}
              </Link>
            )}
          </div>
          <div className="cards">
            {listings.slice(0, 3).map((l) => (
              <Card key={l.slug} listing={l} />
            ))}
          </div>
        </div>
      </section>

      <Steps {...home.steps} />

      <section className="sec soft">
        <div className="w halves broker items-center!">
          <Photo photo="claire" />
          <div>
            <h2>{broker.title}</h2>
            <p className="lead">
              <Fill text={broker.lead} />
            </p>
            <p className="mt-4">{broker.text}</p>
            <p className="acts">
              <a href={phoneHref} className="btn">
                {broker.call}
              </a>
              <Link href="/about" className="btn btn-line">
                {broker.more}
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Questions {...home.questions} />
      <Valuation />
    </>
  );
}
