import { Building2, Hammer, House, Landmark } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { CLIENT_TYPES } from "../data";
import residentialImg from "../assets/clients/residential.webp";
import commercialImg from "../assets/clients/commercial.webp";

const ICONS = { home: House, commercial: Building2, institutional: Landmark, renovation: Hammer };
// Real project photos where we have them; rich brand panels otherwise.
const PHOTOS = { home: residentialImg, commercial: commercialImg };
const PANELS = {
  institutional: "from-brand via-navy-3 to-navy",
  renovation: "from-navy-3 via-navy-2 to-navy",
};

function TypeCard({ item, i }) {
  const ref = useReveal();
  const Icon = ICONS[item.icon] ?? House;
  const photo = PHOTOS[item.icon];

  return (
    <article
      ref={ref}
      className={`reveal reveal-delay-${(i % 4) + 1} group relative flex min-h-[360px] flex-col justify-between overflow-hidden rounded-md bg-navy p-7 shadow-[0_24px_44px_-30px_rgba(13,24,64,0.7)] sm:min-h-[400px] lg:min-h-[440px]`}
    >
      {/* background */}
      {photo ? (
        <>
          <img src={photo} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/70 to-navy/10" />
        </>
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br ${PANELS[item.icon]}`} />
          <div className="bp-grid absolute inset-0 opacity-70" />
          <Icon aria-hidden="true" strokeWidth={0.9} className="absolute -right-8 -top-8 h-56 w-56 text-white/[0.07] transition-transform duration-[900ms] ease-out group-hover:rotate-6 group-hover:scale-110" />
        </>
      )}

      {/* icon badge */}
      <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-accent text-navy shadow-[0_0_0_8px_rgba(223,126,49,0.18)] transition-transform duration-500 group-hover:scale-110">
        <Icon size={25} strokeWidth={1.8} />
      </div>

      {/* copy — always visible (no hover dependency, so it works on touch) */}
      <div className="relative">
        <h3 className="font-display text-[25px] font-semibold leading-tight text-paper">{item.title}</h3>
        <span className="mt-4 block h-[3px] w-12 bg-accent transition-all duration-500 group-hover:w-full" />
        <p className="mt-4 text-[14.5px] leading-relaxed text-paper/80">{item.copy}</p>
      </div>
    </article>
  );
}

export default function ClientTypes() {
  const headingRef = useReveal();
  return (
    <section className="bg-paper pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal max-w-xl">
          <p className="font-mono-label mb-4 text-[11px] text-accent-deep">Who We Build For</p>
          <h2 className="font-display text-[32px] font-semibold leading-tight text-ink sm:text-[40px]">
            One team, four kinds of ambition
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENT_TYPES.map((item, i) => (
            <TypeCard key={item.title} item={item} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
