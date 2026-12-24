import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to #hash targets (sections) or to the top on every navigation. */
export default function ScrollManager() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [hash, key]);
  return null;
}
