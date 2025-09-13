
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function ScrollToTop() {
  const pathname = usePathname();

  // Disable browser scroll restoration and scroll to top on mount
  useEffect(() => {
    let previous: ScrollRestoration | undefined;
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      previous = window.history.scrollRestoration as ScrollRestoration;
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    return () => {
      if (previous) window.history.scrollRestoration = previous;
    };
  }, []);

  // Also scroll to top on route changes (excluding hash-only changes handled by Next)
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}
