import { isDemo } from "@/config/env";
import { phoneHref, site } from "@/config/site";
import { form } from "@/content/form";
import { Ask } from "./ask";

/** The dark section with the form, at the end of the home and selling pages. */
export function Valuation() {
  return (
    <section className="sec value" id="valuation">
      <div className="w halves items-center!">
        <div>
          <h2>{form.title}</h2>
          <p className="lead">{form.text}</p>
          <a href={phoneHref} className="big-phone">
            {site.contact.phone}
          </a>
        </div>
        <Ask isDemo={isDemo} button={form.buttons.value} />
      </div>
    </section>
  );
}
