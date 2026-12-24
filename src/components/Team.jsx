import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, UserRound } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { TEAM } from "../data";
import SmartImage from "./SmartImage";

const AUTOPLAY_MS = 3800;

function TeamCard({ person }) {
  return (
    <article className="group shrink-0 basis-full snap-start sm:basis-[calc((100%-1.25rem)/2)] lg:basis-[calc((100%-2.5rem)/3)]">
      <div className="corner-marks relative aspect-[4/5] overflow-hidden bg-mist-2">
        <SmartImage
          src={person.image}
          alt={person.name}
          label="TEAM PHOTO"
          fallbackIcon={UserRound}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/60 to-transparent" />
      </div>
      <div className="mt-5 border-l-2 border-accent pl-4">
        <h3 className="font-display text-[19px] font-semibold leading-snug text-ink">{person.name}</h3>
        <p className="font-mono-label mt-1 text-[10.5px] text-accent-deep">{person.role}</p>
      </div>
    </article>
  );
}

export default function Team() {
  const headingRef = useReveal();
  const trackRef = useRef(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pos, setPos] = useState({ index: 0, count: TEAM.length });
  const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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
    const count = Math.max(1, TEAM.length - visible + 1);
    setPos({ index: Math.min(count - 1, Math.round(el.scrollLeft / w)), count });
  }, []);

  const go = useCallback((dir) => {
    const el = trackRef.current;
    const w = stepWidth();
    if (!el || !w) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  }, []);

  const goTo = (i) => trackRef.current?.scrollTo({ left: i * stepWidth(), behavior: "smooth" });

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || reduced) return undefined;
    const t = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [paused, inView, reduced, go]);

  return (
    <section id="team" className="bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="font-mono-label mb-4 text-[11px] text-accent-deep">Our Team</p>
            <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
              Experienced professionals, committed to excellence
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-steel">
              Architects, engineers and site supervisors who bring years of Kathmandu Valley
              construction experience to every project we take on.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => go(-1)} aria-label="Previous team members" className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/25 text-brand transition-colors hover:border-accent hover:bg-accent hover:text-navy">
              <ChevronLeft size={18} />
            </button>
            <button onClick={() => go(1)} aria-label="Next team members" className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/25 text-brand transition-colors hover:border-accent hover:bg-accent hover:text-navy">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          className="mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setTimeout(() => setPaused(false), 4000)}
        >
          <div
            ref={trackRef}
            onScroll={measure}
            tabIndex={0}
            aria-label="Team members"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TEAM.map((person) => (
              <TeamCard key={person.name} person={person} />
            ))}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Team slider position">
            {Array.from({ length: pos.count }).map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === pos.index}
                aria-label={`Show team members from position ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${i === pos.index ? "w-8 bg-accent" : "w-1.5 bg-brand/25 hover:bg-brand/50"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
