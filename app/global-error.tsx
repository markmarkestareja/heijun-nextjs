"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

/** Shown when the whole page fails to render; reports the error to Sentry. */
export default function GlobalError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  // This replaces the root layout, so the site's styles and fonts aren't available here.
  return (
    <html lang="en">
      <body
        style={{ fontFamily: "Helvetica, sans-serif", textAlign: "center", padding: "20vh 20px" }}
      >
        <title>Something went wrong</title>
        <h1>Something went wrong</h1>
        <p>Sorry, this page couldn&apos;t load. Please try again.</p>
        <button type="button" onClick={() => retry()}>
          Try again
        </button>
      </body>
    </html>
  );
}
