import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Building2, Images } from "lucide-react";
import { useReveal } from "../hooks/useReveal";
import { CATEGORIES } from "../lib/projects";
import SmartImage from "./SmartImage";
import Carousel from "./Carousel";
import { ProjectLightbox } from "./Lightbox";

/** One project card. `tone` = "dark" (on navy) or "light" (on white). Shows a photo count for multi-photo projects. */
export function ProjectCard({ project, i = 0, onOpen, tone = "dark", animate = true }) {
  const ref = useReveal();
  const light = tone === "light";
  const photos = project.images?.length ?? 1;
  return (
    <button
      ref={animate ? ref : undefined}
      type="button"
      onClick={onOpen}
      aria-label={`${project.title}${photos > 1 ? `, ${photos} photos` : ""} — view`}
      className={`${animate ? `reveal reveal-delay-${(i % 3) + 1}` : ""} corner-marks group relative block w-full overflow-hidden border text-left ${
        light ? "border-mist-2 bg-paper shadow-[0_20px_40px_-30px_rgba(13,24,64,0.5)]" : "border-white/10 bg-navy-2"
      }`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SmartImage
          src={project.cover}
          alt={project.title}
          label="PROJECT PHOTO"
          fallbackIcon={Building2}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${light ? "from-navy/45" : "from-navy/80"} via-transparent to-transparent`} />
        {photos > 1 && (
          <span className="font-mono-label absolute right-3 top-3 flex items-center gap-1.5 rounded-sm bg-navy/80 px-2.5 py-1.5 text-[10px] text-paper backdrop-blur-sm">
            <Images size={12} /> {photos}
          </span>
        )}
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <h3 className={`truncate font-display text-[17px] font-semibold ${light ? "text-ink" : "text-paper"}`}>{project.title}</h3>
          {project.meta && <p className={`font-mono-label mt-1.5 text-[10px] ${light ? "text-steel" : "text-steel-light"}`}>{project.meta}</p>}
        </div>
        <ArrowUpRight size={18} className={`shrink-0 transition-colors group-hover:text-accent ${light ? "text-steel" : "text-steel-light"}`} />
      </div>
    </button>
  );
}

export default function Work() {
  const [slug, setSlug] = useState(CATEGORIES[0]?.slug);
  const [open, setOpen] = useState(null);
  const headingRef = useReveal();
  const cat = CATEGORIES.find((c) => c.slug === slug) ?? CATEGORIES[0];
  if (!cat) return null;

  return (
    <section id="work" className="bg-navy py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={headingRef} className="reveal">
          <p className="font-mono-label mb-4 text-[11px] text-accent-light">Selected Work</p>
          <h2 className="max-w-xl font-display text-[32px] font-semibold leading-tight text-paper sm:text-[40px]">
            Turning vision into reality, one site at a time
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Project categories"
          className="mt-10 flex flex-wrap gap-1.5 sm:gap-2"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={c.slug === cat.slug}
              onClick={() => setSlug(c.slug)}
              className={`font-mono-label border px-3 py-2.5 text-[10px] transition-colors sm:px-4 sm:text-[11px] ${
                c.slug === cat.slug
                  ? "border-accent bg-accent text-navy"
                  : "border-white/15 text-steel-light hover:border-white/40 hover:text-paper"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-steel-light">{cat.blurb}</p>

        <div className="mt-10">
          <Carousel
            key={cat.slug}
            ariaLabel={`${cat.label} projects`}
            items={cat.projects}
            tone="dark"
            renderItem={(p, i) => <ProjectCard project={p} i={i} animate={false} onOpen={() => setOpen(p)} />}
          />
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            to={`/work/${cat.slug}`}
            className="group inline-flex items-center gap-2 rounded-sm border border-accent px-8 py-3.5 font-mono-label text-[12px] text-accent-light transition-colors hover:bg-accent hover:text-navy"
          >
            Load More
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      <ProjectLightbox key={open?.id} project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
