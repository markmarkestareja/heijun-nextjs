"use client";

import { useEffect, useState } from "react";

// True once the first page has loaded in this browser tab.
let hasLoaded = false;

/**
 * A short fade between pages. It plays only on navigations inside the site,
 * never on the first load, so it can't delay the first paint.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [fade] = useState(() => hasLoaded);

  useEffect(() => {
    hasLoaded = true;
  }, []);

  return <div className={fade ? "page-fade" : undefined}>{children}</div>;
}
