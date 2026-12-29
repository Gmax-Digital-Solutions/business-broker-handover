import type { Metadata } from "next";
import { phoneHref } from "@/config/site";
import { selling } from "@/content/selling";
import { Valuation } from "@/components/forms/valuation";
import { Photo } from "@/components/ui/photo";
import { Facts, Hero, Questions, Ticks } from "@/components/ui/sections";
import { ValueLink } from "@/components/ui/value-link";

export const metadata: Metadata = {
  title: "Sell a business",
  description: selling.description,
};

export default function Selling() {
  const { worth, steps, ready } = selling;
  return (
    <>
      <Hero title={selling.title} text={selling.text} photo="meeting">
        <p className="acts">
          <ValueLink />
          <a href={phoneHref} className="btn btn-line">
            {selling.call}
          </a>
        </p>
      </Hero>

      <section className="sec">
        <div className="w">
          <h2>{worth.title}</h2>
          <p className="lead">{worth.text}</p>
          <Facts items={worth.items} />
        </div>
      </section>

      <section className="sec soft">
        <div className="w">
          <h2>{steps.title}</h2>
          <ol className="rows">
            {steps.items.map((s, i) => (
              <li key={s.title}>
                <span className="number" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="w halves items-center!">
          <Photo photo="potterClose" />
          <div>
            <h2>{ready.title}</h2>
            <p className="lead">{ready.text}</p>
            <Ticks items={ready.items} />
          </div>
        </div>
      </section>

      <Questions {...selling.questions} soft />
      <Valuation />
    </>
  );
}
