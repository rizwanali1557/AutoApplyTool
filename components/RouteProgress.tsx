"use client";

import { useEffect, useState, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import PageLoader from "./PageLoader";

/**
 * Shows the CareerShield loader during client-side route transitions.
 * Triggers on internal link clicks and hides when the new page mounts.
 */
export default function RouteProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const prevPath = useRef(pathname);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      const timer = setTimeout(() => setLoading(false), 120);
      return () => clearTimeout(timer);
    }
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    const startLoading = (href: string) => {
      if (!href || href.startsWith("#")) return;
      if (href.startsWith("http") || href.startsWith("mailto:")) return;
      const path = href.split("?")[0].split("#")[0];
      if (path === pathname) return;
      setLoading(true);
    };

    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor || anchor.target === "_blank") return;
      const href = anchor.getAttribute("href");
      if (href) startLoading(href);
    };

    const onPopState = () => setLoading(true);

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [pathname]);

  return (
    <AnimatePresence>
      {loading && <PageLoader key="route-loader" />}
    </AnimatePresence>
  );
}
