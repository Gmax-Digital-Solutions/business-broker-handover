import Link from "next/link";
import { isDemo } from "@/config/env";
import { phoneHref, site } from "@/config/site";
import { DemoNote, Fill, Wordmark } from "@/components/demo/company";

export function Footer() {
  const { contact } = site;
  return (
    <footer className="foot">
      <div className="w">
        <Link href="/">
          <Wordmark />
          <span className="sr-only">, home</span>
        </Link>
        <address className="not-italic">
          {contact.street}, <Fill text="{city}" />, {contact.state}
          <br />
          <a href={phoneHref} className="link">
            {contact.phone}
          </a>
          <br />
          <a href={`mailto:${contact.email}`} className="link">
            {contact.email}
          </a>
        </address>
        <p>
          {contact.hours.map((h) => (
            <span key={h} className="block">
              {h}
            </span>
          ))}
          <Link href="/privacy" className="link">
            Privacy
          </Link>
        </p>
        <p className="w-full text-[15px]">
          {contact.license}. {isDemo ? <DemoNote /> : `© ${new Date().getFullYear()} ${site.name}`}
        </p>
      </div>
    </footer>
  );
}
