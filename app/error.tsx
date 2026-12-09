"use client";

import { useEffect } from "react";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("ShipYard route error:", error);
  }, [error]);

  return (
    <main className="not-found error-page" role="alert">
      <a className="wordmark" href="/shipyard/">shipyard<span>®</span></a>
      <p className="eyebrow"><span className="eyebrow-dot" /> A TEMPORARY DETOUR</p>
      <h1>Rough <em>waters.</em></h1>
      <p>Something went wrong while loading this page. Your collection is still here — please try again.</p>
      <button className="hero-cta retry-button" onClick={() => reset()}>Try again <span aria-hidden="true">↻</span></button>
    </main>
  );
}
