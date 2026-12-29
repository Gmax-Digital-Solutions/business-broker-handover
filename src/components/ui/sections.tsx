import type { ImageKey } from "@/config/images";
import { Fill } from "@/components/demo/company";
import { Photo } from "./photo";

type Item = { title: string; text: string };

/** The top of a page: words on the left, a photo on the right. `children` is the buttons. */
export function Hero({
  title,
  text,
  photo,
  home = false,
  children,
}: Item & { photo: ImageKey; home?: boolean; children: React.ReactNode }) {
  return (
    <section className={`hero ${home ? "hero-home" : ""}`}>
      <div>
        <h1>
          <Fill text={title} />
        </h1>
        <p className="lead">
          <Fill text={text} />
        </p>
        {children}
      </div>
      <figure>
        <Photo photo={photo} first />
      </figure>
    </section>
  );
}

/** Numbered steps, side by side. */
export function Steps({ title, items }: { title: string; items: Item[] }) {
  return (
    <section className="sec">
      <div className="w">
        <h2>{title}</h2>
        <ol className="steps">
          {items.map((s, i) => (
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
  );
}

/** Four short points in a row. */
export function Facts({ items }: { items: Item[] }) {
  return (
    <ul className="facts">
      {items.map((f) => (
        <li key={f.title}>
          <h3>{f.title}</h3>
          <p>{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function Ticks({ items }: { items: readonly string[] }) {
  return (
    <ul className="ticks">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** Questions that open when they're pressed. The first is open already. */
export function Questions({
  title,
  text,
  items,
  soft = false,
}: Item & { items: { q: string; a: string }[]; soft?: boolean }) {
  return (
    <section className={`sec ${soft ? "soft" : ""}`}>
      <div className="w halves questions">
        <div>
          <h2>{title}</h2>
          <p className="lead">
            <Fill text={text} />
          </p>
        </div>
        <div>
          {items.map((i, n) => (
            <details key={i.q} open={n === 0}>
              <summary>{i.q}</summary>
              <p>{i.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A dark strip with one button, near the end of a page. */
export function Band({ title, text, children }: Item & { children: React.ReactNode }) {
  return (
    <section className="band">
      <div className="w">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
