"use client";

import { useEffect, useState } from "react";

/**
 * True after the component has mounted in the browser.
 * Used to keep decorative repeats (marquee copies) out of the static HTML,
 * so crawlers and AI agents read a smaller page. Visitors see the same thing.
 */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);
  return mounted;
}
