import { useReveal } from "../hooks/useReveal";
import { STATS } from "../data";

function Stat({ stat, i }) {
  const ref = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${Math.min(i + 1, 4)} border-l border-white/10 pl-6 first:border-l-0 first:pl-0 sm:first:border-l sm:first:pl-6 lg:first:border-l-0 lg:first:pl-0`}
    >
      <div className="font-display text-[44px] font-semibold leading-none text-paper sm:text-[52px]">{stat.value}</div>
      <div className="mt-3 text-[15px] font-medium text-paper/90">{stat.label}</div>
      <div className="font-mono-label mt-1 text-[10px] text-steel-light">{stat.note}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative bg-navy bp-grid py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 sm:gap-x-8">
          {STATS.map((stat, i) => (
            <Stat key={stat.label} stat={stat} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
