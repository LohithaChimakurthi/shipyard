import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <Link className="wordmark" href="/">shipyard<span>®</span></Link>
      <p className="eyebrow"><span className="eyebrow-dot" /> WRONG TURN, GOOD STORY</p>
      <h1>Lost at <em>sea?</em></h1>
      <p>We couldn&apos;t find that product. It may have sailed away or the link may be off course.</p>
      <Link className="hero-cta" href="/#catalog">Back to the collection <span aria-hidden="true">↗</span></Link>
    </main>
  );
}
