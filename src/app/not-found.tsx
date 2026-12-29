import Link from "next/link";
import { Hero } from "@/components/ui/sections";

export default function NotFound() {
  return (
    <Hero
      title="We can’t find that page."
      text="The link may be old, or the business may have sold. Here’s what’s for sale now."
      photo="greenhouse"
    >
      <p className="acts">
        <Link href="/buying#listings" className="btn">
          See businesses for sale
        </Link>
        <Link href="/" className="btn btn-line">
          Go to the home page
        </Link>
      </p>
    </Hero>
  );
}
