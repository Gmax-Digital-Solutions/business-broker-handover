import type { Metadata } from "next";
import Link from "next/link";
import { buying } from "@/content/buying";
import { Browse } from "@/components/listings/browse";
import { Photo } from "@/components/ui/photo";
import { Band, Hero, Steps, Ticks } from "@/components/ui/sections";

export const metadata: Metadata = {
  title: "Businesses for sale",
  description: buying.description,
};

export default function Buying() {
  const { first, band } = buying;
  return (
    <>
      <Hero title={buying.title} text={buying.text} photo="couple">
        <p className="acts">
          <a href="#listings" className="btn">
            {buying.browse}
          </a>
          <Link href="/contact?want=buy" className="btn btn-line">
            {buying.ask}
          </Link>
        </p>
      </Hero>

      <section className="sec soft" id="listings">
        <div className="w">
          <h2>{buying.list.title}</h2>
          <Browse />
        </div>
      </section>

      <Steps {...buying.steps} />

      <section className="sec soft">
        <div className="w halves items-center!">
          <div>
            <h2>{first.title}</h2>
            <p className="lead">{first.text}</p>
            <Ticks items={first.items} />
          </div>
          <Photo photo="greenhouse" />
        </div>
      </section>

      <Band {...band}>
        <Link href="/contact?want=buy" className="btn btn-white">
          {buying.ask}
        </Link>
      </Band>
    </>
  );
}
