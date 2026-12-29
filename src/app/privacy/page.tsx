import type { Metadata } from "next";
import { privacy } from "@/content/privacy";
import { Fill } from "@/components/demo/company";

export const metadata: Metadata = { title: privacy.title, description: privacy.intro };

export default function Privacy() {
  return (
    <>
      <section className="soft py-[clamp(44px,5vw,72px)]">
        <div className="w">
          <h1>{privacy.title}</h1>
          <p className="lead">{privacy.intro}</p>
        </div>
      </section>
      <section className="sec pt-6!">
        <div className="w">
          <div className="plain">
            {privacy.parts.map((p) => (
              <div key={p.title}>
                <h2>{p.title}</h2>
                <p>
                  <Fill text={p.text} />
                </p>
              </div>
            ))}
            {privacy.sample && <p className="mt-10! text-[16px]">{privacy.sample}</p>}
          </div>
        </div>
      </section>
    </>
  );
}
