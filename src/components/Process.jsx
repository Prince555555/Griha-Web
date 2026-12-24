import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, ClipboardList, HardHat, KeyRound, PencilRuler } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { PROCESS } from "../data";

const ICONS = { consult: ClipboardList, design: PencilRuler, build: HardHat, handover: KeyRound };

function Step({ step, index, active, onActive, isLast }) {
  const ref = useRef(null);
  const Icon = ICONS[step.icon];
  const reached = index <= active;
  const done = index < active;

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    // A step becomes "current" when it crosses the middle band of the viewport.
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && onActive(index),
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [index, onActive]);

  // NOTE: no scroll-reveal on these cards. Their classes change as the active step changes, and a
  // reveal class added outside React would be wiped on re-render (leaving the card invisible on phones).
  return (
    <li ref={ref} className="grid grid-cols-[44px_1fr] gap-4 sm:grid-cols-[64px_1fr] sm:gap-8">
      {/* node + connector */}
      <div className="flex flex-col items-center">
        <div
          className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 sm:h-16 sm:w-16 ${
            reached
              ? "border-accent bg-accent text-navy shadow-[0_0_0_6px_rgba(223,126,49,0.15)] sm:shadow-[0_0_0_8px_rgba(223,126,49,0.15)]"
              : "border-white/20 bg-navy-2 text-steel-light"
          }`}
        >
          {done ? (
            <Check className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={2.4} />
          ) : (
            <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" strokeWidth={1.8} />
          )}
        </div>
        {!isLast && (
          <div className="relative my-2 w-px flex-1 bg-white/15">
            <div
              className="absolute inset-x-0 top-0 h-full w-px origin-top bg-accent transition-transform duration-700 ease-out"
              style={{ transform: `scaleY(${done ? 1 : 0})` }}
            />
          </div>
        )}
      </div>

      {/* card (padding-bottom, not margin, so the connector spans the full row) */}
      <div className={isLast ? "" : "pb-6 sm:pb-10"}>
        <div
          className={`relative overflow-hidden rounded-md border p-5 transition-colors duration-500 sm:p-8 ${
            reached ? "border-accent/40 bg-navy-2" : "border-white/10 bg-navy-2/50"
          }`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-1 -top-4 select-none font-display text-[96px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(169,180,222,0.18)] sm:-right-2 sm:-top-6 sm:text-[150px]"
          >
            {step.step}
          </span>
          <p className={`font-mono-label relative text-[10.5px] transition-colors ${reached ? "text-accent-light" : "text-steel-light"}`}>
            Stage {step.step}
          </p>
          <h3 className="relative mt-2 font-display text-[22px] font-semibold text-paper sm:text-[28px]">{step.title}</h3>
          <p className="relative mt-3 max-w-lg text-[14.5px] leading-relaxed text-steel-light sm:text-[15px]">{step.copy}</p>
          <ul className="relative mt-5 flex flex-wrap gap-2">
            {step.points.map((p) => (
              <li key={p} className="font-mono-label rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-paper/90">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export default function Process() {
  const headingRef = useReveal();
  const [active, setActive] = useState(0);

  return (
    // overflow-clip (not -hidden): hidden would stop the left column's `sticky` from working on desktop
    <section id="process" className="relative overflow-clip bg-navy py-20 sm:py-28">
      <div className="bp-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div ref={headingRef} className="reveal lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="font-mono-label mb-4 text-[11px] text-accent-light">How We Work</p>
            <h2 className="font-display text-[32px] font-semibold leading-tight text-paper sm:text-[44px]">
              Four stages, <span className="text-accent">no shortcuts</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-steel-light">
              One accountable team from the first site visit to the day you receive the keys — so
              nothing gets lost between design and construction.
            </p>

            <div className="mt-8 flex items-center gap-3" aria-hidden="true">
              {PROCESS.map((s, i) => (
                <span key={s.step} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-white/15"}`} />
              ))}
            </div>
            <p className="font-mono-label mt-3 text-[10.5px] text-steel-light">
              Stage {PROCESS[active].step} of {String(PROCESS.length).padStart(2, "0")} · {PROCESS[active].title}
            </p>

            <Link
              to={{ pathname: "/", hash: "#contact" }}
              className="group mt-9 inline-flex items-center gap-2 rounded-sm bg-accent px-7 py-3.5 font-mono-label text-[12px] font-semibold text-navy transition-colors hover:bg-accent-light"
            >
              Start Your Project
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {PROCESS.map((step, i) => (
            <Step key={step.step} step={step} index={i} active={active} onActive={setActive} isLast={i === PROCESS.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
