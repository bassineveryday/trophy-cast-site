"use client";

import { useEffect, useState } from "react";
import { copyrightYear } from "@/lib/copyrightYear";

/**
 * The pages that use this are built once per deploy, so the year in their HTML is the
 * BUILD year. Changing `key` after load makes React replace that text with today's year,
 * even when the first browser render disagreed with the HTML.
 */
export function CopyrightYear() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <span key={loaded ? "browser" : "built"} suppressHydrationWarning>
      {copyrightYear()}
    </span>
  );
}
