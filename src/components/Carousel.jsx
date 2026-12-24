import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Scroll-snap slider: 3 items per view on desktop, 2 on tablet, 1 on mobile.
 * Arrows + dots only appear when there are more items than fit. Swipe works natively.
 * Re-mount (via `key`) when `items` changes so the scroll position resets.
 */
export default function Carousel({ items, renderItem, ariaLabel, tone = "dark" }) {
  const trackRef = useRef(null);
  const [pos, setPos] = useState({ index: 0, count: 1 });

  const stepWidth = () => {
    const el = trackRef.current;
    const first = el?.firstElementChild;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };

  const measure = useCallback(() => {
    const el = trackRef.current;
    const w = stepWidth();
    if (!el || !w) return;
    const visible = Math.max(1, Math.round((el.clientWidth + 1) / w));
    const count = Math.max(1, items.length - visible + 1);
    setPos({ index: Math.min(count - 1, Math.round(el.scrollLeft / w)), count });
  }, [items.length]);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const go = (dir) => {
    const el = trackRef.current;
    const w = stepWidth();
    if (el && w) el.scrollBy({ left: dir * w, behavior: "smooth" });
  };
  const goTo = (i) => trackRef.current?.scrollTo({ left: i * stepWidth(), behavior: "smooth" });

  const dark = tone === "dark";
  const arrow = dark
    ? "border-white/20 text-paper hover:border-accent hover:bg-accent hover:text-navy disabled:hover:border-white/20 disabled:hover:bg-transparent disabled:hover:text-paper"
    : "border-brand/25 text-brand hover:border-accent hover:bg-accent hover:text-navy disabled:hover:border-brand/25 disabled:hover:bg-transparent disabled:hover:text-brand";
  const dotOff = dark ? "bg-white/25 hover:bg-white/50" : "bg-brand/25 hover:bg-brand/50";
  const hasMore = pos.count > 1;

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={measure}
        tabIndex={0}
        aria-label={ariaLabel}
        className={`flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${hasMore ? "" : "justify-center"}`}
      >
        {items.map((item, i) => (
          <div
            key={item.id ?? i}
            className="shrink-0 basis-full snap-start sm:basis-[calc((100%-1.5rem)/2)] lg:basis-[calc((100%-3rem)/3)]"
          >
            {renderItem(item, i)}
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={`${ariaLabel} position`}>
            {Array.from({ length: pos.count }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === pos.index}
                aria-label={`Go to position ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${i === pos.index ? "w-8 bg-accent" : `w-1.5 ${dotOff}`}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button onClick={() => go(-1)} disabled={pos.index === 0} aria-label="Previous projects" className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${arrow}`}>
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => go(1)} disabled={pos.index >= pos.count - 1} aria-label="Next projects" className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${arrow}`}>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
