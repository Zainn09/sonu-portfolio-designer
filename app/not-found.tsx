import Link from "next/link";
import { SONULogo } from "@/components/SONULogo";

export default function NotFound() {
  return (
    <main className="not-found">
      <a href="/" className="not-found__brand" aria-label="SONU home">
        <SONULogo />
      </a>
      <span className="eyebrow">404 / OUT OF FRAME</span>
      <h1>
        THIS PAGE
        <br />
        <em>ISN&apos;T IN THE CUT.</em>
      </h1>
      <p>The link may have moved, or the frame may not exist yet.</p>
      <Link className="button button--orange" href="/">
        BACK TO THE PORTFOLIO <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
