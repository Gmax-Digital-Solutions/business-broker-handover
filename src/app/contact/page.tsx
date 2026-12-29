import { Suspense } from "react";
import type { Metadata } from "next";
import { isDemo } from "@/config/env";
import { site } from "@/config/site";
import { contact as words } from "@/content/contact";
import { form } from "@/content/form";
import { Fill } from "@/components/demo/company";
import { Ask, AskFromLink } from "@/components/forms/ask";
import { Steps } from "@/components/ui/sections";

export const metadata: Metadata = { title: "Contact", description: words.description };

export default function Contact() {
  const { labels } = words;
  const ask = { isDemo, button: form.buttons.contact, className: "boxed" };
  return (
    <>
      <section className="sec soft" id="valuation">
        <div className="w halves contact">
          <div>
            <h1>{words.title}</h1>
            <p className="lead">{words.text}</p>
            <dl>
              <div>
                <dt>{labels.phone}</dt>
                <dd>
                  <Fill text="{phone}" />
                </dd>
              </div>
              <div>
                <dt>{labels.email}</dt>
                <dd>
                  <Fill text="{email}" />
                </dd>
              </div>
              <div>
                <dt>{labels.visit}</dt>
                <dd>
                  {site.contact.street}, <Fill text="{city}" />, {site.contact.state}
                </dd>
              </div>
              <div>
                <dt>{labels.hours}</dt>
                <dd>{site.contact.hours.join(" ")}</dd>
              </div>
            </dl>
          </div>
          <Suspense fallback={<Ask {...ask} />}>
            <AskFromLink {...ask} />
          </Suspense>
        </div>
      </section>
      <Steps {...words.next} />
    </>
  );
}
