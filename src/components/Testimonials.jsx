import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { CONTACT, SHAPO_WIDGET_ID, TESTIMONIALS } from "../data";

const SHAPO_SRC = "https://cdn.shapo.io/js/embed.js";
const AUTOPLAY_MS = 5500;
const GIVE_UP_MS = 25000; // slow connections: wait this long before showing our own review cards
const isMobile = () => typeof window !== "undefined" && window.matchMedia?.("(max-width: 639px)").matches;

/* ------------------------------------------------------------------ */
/* Fallback: our own review cards (shown if the Shapo widget can't load) */
/* ------------------------------------------------------------------ */
function Quote({ item }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-ink/10 bg-white/70 p-7">
      <div>
        <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={15} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <blockquote className="mt-5 text-[15.5px] leading-relaxed text-ink/85">&ldquo;{item.quote}&rdquo;</blockquote>
      </div>
      <figcaption className="mt-7 border-t border-ink/10 pt-4">
        <p className="font-display text-[15px] font-semibold text-ink">{item.name}</p>
        <p className="font-mono-label mt-0.5 text-[10px] text-accent-deep">{item.role}</p>
      </figcaption>
    </figure>
  );
}

function StaticReviews() {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const goTo = useCallback((i) => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  const onScroll = () => {
    const el = trackRef.current;
    if (el && el.clientWidth) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Mobile only: advance one review at a time, looping back to the first.
  useEffect(() => {
    if (paused || !inView || reduced || !isMobile()) return undefined;
    const t = setInterval(() => goTo((index + 1) % TESTIMONIALS.length), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, inView, reduced, index, goTo]);

  return (
    <div onTouchStart={() => setPaused(true)} onTouchEnd={() => setTimeout(() => setPaused(false), 6000)}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {TESTIMONIALS.map((item) => (
          <div key={item.name} className="w-full shrink-0 snap-center px-0.5 sm:w-auto sm:shrink sm:px-0">
            <Quote item={item} />
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-center gap-2 sm:hidden" role="tablist" aria-label="Reviews">
        {TESTIMONIALS.map((item, i) => (
          <button
            key={item.name}
            role="tab"
            aria-selected={i === index}
            aria-label={`Show review ${i + 1}`}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-8 bg-accent" : "w-1.5 bg-brand/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Shapo widget inside a branded container                              */
/* ------------------------------------------------------------------ */
function ShapoPanel({ state, onState }) {
  const boxRef = useRef(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;

    // Shapo draws an iframe into this div; as soon as it adds anything, the widget is "ready".
    // (If it arrives late — slow connection — this still recovers from "failed".)
    const check = () => box.childElementCount > 0 && onState("ready");
    const mo = new MutationObserver(check);
    mo.observe(box, { childList: true, subtree: true });

    if (window._shapoLoaded) {
      // The script already ran earlier (e.g. visitor navigated away and back): ask it to scan for our new div.
      window.Shapo?.scan?.();
    } else {
      // Load the script AFTER the div exists (React renders the div after page load).
      document.getElementById("shapo-embed-js")?.remove();
      const script = document.createElement("script");
      script.id = "shapo-embed-js";
      script.src = SHAPO_SRC;
      script.defer = true;
      script.onerror = () => onState("failed");
      document.body.appendChild(script);
    }

    const timeout = setTimeout(() => box.childElementCount === 0 && onState("failed"), GIVE_UP_MS);
    check();
    return () => {
      mo.disconnect();
      clearTimeout(timeout);
    };
  }, [onState]);

  return (
    <div className="relative overflow-hidden rounded-md border border-ink/10 bg-paper p-5 shadow-[0_30px_60px_-38px_rgba(13,24,64,0.5)] sm:p-8">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-light to-accent" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-mist-2 pb-5">
        <div className="flex items-center gap-1 text-accent" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, s) => (
            <Star key={s} size={16} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <a
          href={CONTACT.mapUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-1.5 font-mono-label text-[11px] font-semibold text-brand transition-colors hover:text-accent-deep"
        >
          See all reviews on Google
          <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>

      <div className={`relative ${state === "loading" ? "min-h-[260px]" : ""}`}>
        {state === "loading" && (
          <div className="absolute inset-0 grid animate-pulse gap-4 sm:grid-cols-3" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <div key={i} className={`rounded-md bg-mist p-5 ${i > 0 ? "hidden sm:block" : ""}`}>
                <div className="h-3 w-24 rounded bg-mist-2" />
                <div className="mt-5 h-3 w-full rounded bg-mist-2" />
                <div className="mt-2 h-3 w-5/6 rounded bg-mist-2" />
                <div className="mt-2 h-3 w-2/3 rounded bg-mist-2" />
              </div>
            ))}
          </div>
        )}
        {/* Shapo fills this div (its id must be exactly shapo-widget-<id>). React renders no children here. */}
        <div ref={boxRef} id={`shapo-widget-${SHAPO_WIDGET_ID}`} className="relative" />
      </div>
    </div>
  );
}

export default function Testimonials() {
  const headingRef = useReveal();
  const [state, setState] = useState("loading"); // loading | ready | failed

  return (
    <section id="reviews" className="bg-mist-2 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal max-w-xl">
          <p className="font-mono-label mb-4 text-[11px] text-accent-deep">Client Reviews</p>
          <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
            Why clients keep coming back
          </h2>
        </div>

        <div className="mt-12">
          <div className={state === "failed" ? "hidden" : ""}>
            <ShapoPanel state={state} onState={setState} />
          </div>
          {state === "failed" && <StaticReviews />}
        </div>
      </div>
    </section>
  );
}
