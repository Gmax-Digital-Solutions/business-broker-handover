import type { Metadata } from "next";
import Link from "next/link";
import { phoneHref, site } from "@/config/site";
import { about } from "@/content/about";
import { Fill } from "@/components/demo/company";
import { Photo } from "@/components/ui/photo";
import { Band, Facts, Hero } from "@/components/ui/sections";
import { ValueLink } from "@/components/ui/value-link";

export const metadata: Metadata = { title: "About us", description: about.description };

export default function About() {
  const { story, count, where } = about;
  return (
    <>
      <Hero title={about.title} text={about.text} photo="claire">
        <p className="acts">
          <a href={phoneHref} className="btn">
            {about.call}
          </a>
          <Link href="/contact" className="btn btn-line">
            {about.message}
          </Link>
        </p>
      </Hero>

      <section className="sec">
        <div className="w halves">
          <h2>
            <Fill text={story.title} />
          </h2>
          <div>
            <p className="lead mt-0!">{story.lead}</p>
            <p className="mt-3.5 max-w-[62ch]">{story.text}</p>
          </div>
        </div>
      </section>

      <section className="sec soft">
        <div className="w">
          <h2>{count.title}</h2>
          <Facts items={count.items} />
        </div>
      </section>

      <Photo photo="town" className="town" sizes="100vw" />

      <section className="sec">
        <div className="w halves">
          <div>
            <h2>{where.title}</h2>
            <p className="lead">
              <Fill text={where.text} />
            </p>
          </div>
          <ul className="towns">
            {site.towns.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <Band {...about.band}>
        <ValueLink className="btn btn-white" />
      </Band>
    </>
  );
}
